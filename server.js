import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import api from "./routes/api.js";

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));
app.disable("x-powered-by");
if (process.env.VERCEL) app.set("trust proxy", 1);
app.use((req, res, next) => {
    res.set("X-Content-Type-Options", "nosniff");
    res.set("X-Frame-Options", "DENY");
    res.set("Referrer-Policy", "same-origin");
    next();
});
app.use("/api", api);

// Only public/ can be accessed by a browser. Backend, database and .env
// files are deliberately outside this directory.
app.use(express.static(path.join(root, "public")));
app.use((req, res) => res.status(404).send("Page not found."));
app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.status === 413) return res.status(413).json({ error: "Image too large. Maximum 2 MB." });
    if (error.status === 400) return res.status(400).json({ error: "Invalid request." });
    console.error("Request failed:", error.name);
    res.status(500).json({ error: "Something went wrong. Please try again." });
});

// Vercel imports the exported app. Run the local server with npm start.
if (!process.env.VERCEL && process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const port = process.env.PORT || 4000;
    app.listen(port, () => console.log("MiB is running at http://localhost:" + port));
}
export default app;
