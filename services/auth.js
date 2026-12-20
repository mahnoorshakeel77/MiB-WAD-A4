import { randomBytes, scrypt as scryptCallback, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import { User } from "../models/User.js";
import { Session } from "../models/Session.js";
import { Attempt } from "../models/Attempt.js";

const scrypt = promisify(scryptCallback);
const week = 7 * 24 * 60 * 60 * 1000;
const digest = value => createHash("sha256").update(value).digest("hex");

// Passwords are salted and hashed, never saved or sent back as plain text.
export async function hashPassword(password) {
    const salt = randomBytes(16).toString("hex");
    const hash = await scrypt(password, salt, 64);
    return salt + ":" + hash.toString("hex");
}
export async function verifyPassword(password, stored) {
    if (typeof stored !== "string" || !/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(stored)) return false;
    const [salt, hash] = stored.split(":");
    const actual = await scrypt(password, salt, 64);
    return timingSafeEqual(actual, Buffer.from(hash, "hex"));
}

function tokenFrom(req) {
    const match = (req.headers.cookie || "").match(/(?:^|;\s*)mib_session=([a-f0-9]{64})(?:;|$)/);
    return match ? match[1] : null;
}
const cookieOptions = {
    httpOnly: true, sameSite: "strict", secure: Boolean(process.env.VERCEL) ||
        process.env.NODE_ENV === "production", path: "/"
};

export async function createSession(req, res, userId) {
    const old = tokenFrom(req);
    if (old) await Session.deleteOne({ tokenHash: digest(old) });
    const token = randomBytes(32).toString("hex");
    await Session.create({ tokenHash: digest(token), userId, expiresAt: new Date(Date.now() + week) });
    res.cookie("mib_session", token, { ...cookieOptions, maxAge: week });
}

export async function endSession(req, res) {
    const token = tokenFrom(req);
    if (token) await Session.deleteOne({ tokenHash: digest(token) });
    res.clearCookie("mib_session", cookieOptions);
}

export async function requireUser(req, res, next) {
    const token = tokenFrom(req);
    const session = token && await Session.findOne({
        tokenHash: digest(token), expiresAt: { $gt: new Date() }
    });
    const user = session && await User.findById(session.userId);
    if (!user) return res.status(401).json({ error: "Please log in to continue." });
    req.user = user;
    next();
}

// Limit repeated attempts per username. The counter is stored in MongoDB.
export async function allowAttempt(scope, key, max) {
    const window = 10 * 60 * 1000;
    const bucket = Math.floor(Date.now() / window);
    const id = digest(scope + ":" + key + ":" + bucket);
    const entry = await Attempt.findOneAndUpdate({ _id: id }, {
        $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((bucket + 1) * window + 60000) }
    }, { upsert: true, returnDocument: "after" });
    return entry.count <= max;
}
