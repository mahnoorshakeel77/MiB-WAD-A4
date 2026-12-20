import mongoose from "mongoose";

// Expired sessions are automatically removed by MongoDB's TTL index.
// Only a hash of the random session token is stored in the database.
const sessionSchema = new mongoose.Schema({
    tokenHash: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    expiresAt: { type: Date, required: true, expires: 0 }
});

export const Session = mongoose.model("Session", sessionSchema);
