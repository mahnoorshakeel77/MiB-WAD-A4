import mongoose from "mongoose";

// Short-lived login/signup counters (shared by all Vercel instances).
const attemptSchema = new mongoose.Schema({
    _id: String, count: Number,
    expiresAt: { type: Date, required: true, expires: 0 }
});
export const Attempt = mongoose.model("Attempt", attemptSchema);
