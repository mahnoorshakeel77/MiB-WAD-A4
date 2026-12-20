import express from "express";
import { randomUUID } from "node:crypto";
import { User } from "../models/User.js";
import { Session } from "../models/Session.js";
import { connectDB } from "../services/database.js";
import { hashPassword, verifyPassword, createSession, endSession, requireUser, allowAttempt } from "../services/auth.js";
import { signupSchema, loginSchema, profileSchema, feedbackSchema, preferencesSchema, vaultSchema,
    wishlistSchema, savedLookSchema, aiSchemas, decodeImage } from "../services/validation.js";
import { generateLooks } from "../services/makeupAgent.js";

const router = express.Router();

// Do not allow cross-site mutation requests. The cookie is also SameSite=Strict.
router.use((req, res, next) => {
    res.set("Cache-Control", "no-store");
    if (!["GET", "HEAD"].includes(req.method)) {
        const origin = req.get("origin");
        if (req.get("sec-fetch-site") === "cross-site" ||
            (origin && origin !== "http://" + req.get("host") && origin !== "https://" + req.get("host"))) {
            return res.status(403).json({ error: "Cross-site request blocked." });
        }
        if (!req.is("application/json")) return res.status(415).json({ error: "Use JSON requests." });
    }
    next();
});
router.use(express.json({ limit: "3mb" }));

router.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("MongoDB connection failed:", error.name);
        res.status(503).json({ error: "Database unavailable. Check MONGODB_URI and Atlas network access." });
    }
});

router.get("/health", (req, res) => res.json({ database: "connected" }));

function input(schema, req, res) {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
        const first = parsed.error.issues[0];
        res.status(400).json({ error: "Invalid " + (first.path.join(".") || "input") + ": " + first.message });
        return null;
    }
    return parsed.data;
}
function accountData(user) {
    return {
        profile: { name: user.name, username: user.username, contact: user.contact },
        preferences: user.preferences, vault: user.vault,
        wishlist: user.wishlist, looks: user.looks
    };
}

router.post("/signup", async (req, res) => {
    const data = input(signupSchema, req, res);
    if (!data) return;
    if (!await allowAttempt("signup", req.ip || "unknown", 20))
        return res.status(429).json({ error: "Too many registration attempts. Try again later." });
    if (await User.exists({ username: data.username }))
        return res.status(409).json({ error: "This username is already registered." });
    try {
        await User.create({
            name: data.name, username: data.username, contact: data.contact,
            passwordHash: await hashPassword(data.password)
        });
        res.status(201).json({ message: "Account created. Please log in." });
    } catch (error) {
        if (error.code === 11000) return res.status(409).json({ error: "This username is already registered." });
        throw error;
    }
});

router.post("/login", async (req, res) => {
    const data = input(loginSchema, req, res);
    if (!data) return;
    if (!await allowAttempt("login", data.username, 15) ||
        !await allowAttempt("login-ip", req.ip || "unknown", 75))
        return res.status(429).json({ error: "Too many login attempts. Try again in 10 minutes." });
    const user = await User.findOne({ username: data.username }).select("+passwordHash");
    // Do comparable hashing work even for an unknown username.
    const stored = user ? user.passwordHash : "0".repeat(32) + ":" + "0".repeat(128);
    const correct = await verifyPassword(data.password, stored);
    if (!user || !correct) return res.status(401).json({ error: "Incorrect username or password." });
    await createSession(req, res, user._id);
    res.json({ message: "Logged in." });
});

router.post("/logout", async (req, res) => {
    await endSession(req, res);
    res.json({ message: "Logged out." });
});

// All routes below must be authenticated. IDs always come from the session.
router.use(requireUser);
router.get("/me", (req, res) => res.json(accountData(req.user)));

router.put("/profile", async (req, res) => {
    const data = input(profileSchema, req, res);
    if (!data) return;
    req.user.name = data.name;
    await req.user.save();
    res.json(accountData(req.user));
});
router.put("/preferences", async (req, res) => {
    const data = input(preferencesSchema, req, res);
    if (!data) return;
    req.user.preferences = data;
    await req.user.save();
    res.json(accountData(req.user));
});

// Feedback is collected for the course project's owners in Atlas, not emailed.
router.post("/feedback", async (req, res) => {
    const data = input(feedbackSchema, req, res);
    if (!data) return;
    const updated = await User.updateOne({ _id: req.user._id, "feedback.99": { $exists: false } }, {
        $push: { feedback: { message: data.message, createdAt: new Date() } }
    });
    if (!updated.modifiedCount) return res.status(409).json({ error: "Feedback limit reached." });
    res.status(201).json({ message: "Feedback submitted." });
});

// The account owns its three lists. Add/remove an individual item rather than
// overwriting the whole list, so changes on one device do not erase another.
const lists = { vault: vaultSchema, wishlist: wishlistSchema, looks: savedLookSchema };
function escapeRegex(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

for (const [list, schema] of Object.entries(lists)) {
    router.post("/" + list, async (req, res) => {
        const data = input(schema, req, res);
        if (!data) return;
        const item = { ...data, id: randomUUID() };
        if (list === "vault") item.name = data.brand + " " + data.productName + " — " + data.shade;
        if (list === "looks") item.date = new Date().toISOString().slice(0, 10);
        const field = list === "looks" ? "title" : "name";
        const match = { [field]: new RegExp("^" + escapeRegex(item[field]) + "$", "i") };
        if (list === "looks") { match.source = item.source; match.description = item.description; }
        if (list === "vault") match.category = item.category;

        const user = await User.findOneAndUpdate({
            _id: req.user._id, [list + ".99"]: { $exists: false },
            [list]: { $not: { $elemMatch: match } }
        }, { $push: { [list]: item } }, { returnDocument: "after" });
        if (!user) return res.status(409).json({ error: "This item is already saved or your list is full (100 items)." });
        res.status(201).json(accountData(user));
    });
    router.delete("/" + list + "/:id", async (req, res) => {
        if (!/^[a-f0-9-]{36}$/.test(req.params.id)) return res.status(400).json({ error: "Invalid item ID." });
        const user = await User.findOneAndUpdate({ _id: req.user._id }, {
            $pull: { [list]: { id: req.params.id } }
        }, { returnDocument: "after" });
        if (!user) return res.status(401).json({ error: "Account no longer exists." });
        res.json(accountData(user));
    });
}

router.delete("/account", async (req, res) => {
    await Session.deleteMany({ userId: req.user._id });
    await User.deleteOne({ _id: req.user._id });
    await endSession(req, res);
    res.json({ message: "Account deleted." });
});

// AI endpoints load the account from MongoDB through requireUser above.
router.post("/ai/:mode", async (req, res) => {
    const mode = req.params.mode;
    if (!Object.hasOwn(aiSchemas, mode)) return res.status(404).json({ error: "Unknown AI feature." });
    const data = input(aiSchemas[mode], req, res);
    if (!data) return;
    let image;
    try { image = decodeImage(data.image); }
    catch (error) { return res.status(400).json({ error: error.message }); }

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
        process.env.GOOGLE_GENERATIVE_AI_API_KEY === "YOUR_GOOGLE_AI_STUDIO_KEY") {
        return res.status(503).json({ error: "Gemini API key is not configured." });
    }
    // Per-account cooldown persists across browser reloads and Vercel instances.
    const now = new Date();
    const allowed = await User.updateOne({ _id: req.user._id, nextAIRequest: { $lte: now } }, {
        $set: { nextAIRequest: new Date(Date.now() + 15000) }
    });
    if (!allowed.modifiedCount) return res.status(429).json({ error: "Please wait 15 seconds between AI requests." });

    try {
        const looks = await generateLooks(mode, data, req.user, image);
        res.json({ looks });
    } catch (error) {
        console.error("AI request failed:", error.name, error.statusCode || "");
        const code = error.statusCode || error.lastError?.statusCode || error.cause?.statusCode;
        const limited = code === 429;
        res.status(limited ? 429 : 502).json({
            error: limited ? "Gemini's rate limit has been reached. Please try again later." :
                code === 403 || code === 401 ? "Gemini denied access. Verify your API key and free-tier project eligibility." :
                code === 404 ? "Gemini model unavailable. Check the AI_MODEL setting." :
                "MiB could not generate a valid guide. Please try again, or check the Gemini settings."
        });
    }
});
router.use((req, res) => res.status(404).json({ error: "API route not found." }));
export default router;
