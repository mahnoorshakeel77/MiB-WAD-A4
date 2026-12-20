import mongoose from "mongoose";
import { User } from "../models/User.js";
import { Session } from "../models/Session.js";
import { Attempt } from "../models/Attempt.js";

// Reuse the same connection during local development and warm Vercel requests.
let connection;
export async function connectDB() {
    if (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes("YOUR_CLUSTER")) {
        throw new Error("MONGODB_URI is not configured.");
    }
    if (!connection || mongoose.connection.readyState === 0) {
        connection = mongoose.connect(process.env.MONGODB_URI, {
            dbName: "MiB",
            maxPoolSize: 5,
            serverSelectionTimeoutMS: 8000
        }).then(async () => {
            // Ensure username uniqueness and session expiry indexes exist.
            await Promise.all([User.init(), Session.init(), Attempt.init()]);
        }).catch(error => {
            connection = null;
            throw error;
        });
    }
    return connection;
}
