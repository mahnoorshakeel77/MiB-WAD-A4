import mongoose from "mongoose";

// One document per account. Embedded lists belong only to that account.
const vaultSchema = new mongoose.Schema({
    id: String, brand: String, category: String, productName: String,
    shade: String, name: String, quantity: Number, finish: String, favorite: Boolean
}, { _id: false });

const wishlistSchema = new mongoose.Schema({
    id: String, name: String, category: String
}, { _id: false });

const stepSchema = new mongoose.Schema({
    instruction: String, product: String, brush: String, technique: String
}, { _id: false });

const lookSchema = new mongoose.Schema({
    id: String, title: String, description: String, time: Number, level: Number,
    source: String, date: String, products: [String], brushes: [String],
    steps: [stepSchema]
}, { _id: false });

const preferencesSchema = new mongoose.Schema({
    preferredName: String, altEmail: String, altPhone: String, age: Number,
    makeupStyle: [String], skinType: [String], region: String, skillLevel: String,
    climate: String, occupation: String, gender: String, glasses: String,
    extraPreferences: String
}, { _id: false });

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    contact: { type: String, required: true },
    passwordHash: { type: String, required: true, select: false },
    preferences: { type: preferencesSchema, default: () => ({}) },
    vault: { type: [vaultSchema], default: [] },
    wishlist: { type: [wishlistSchema], default: [] },
    looks: { type: [lookSchema], default: [] },
    feedback: [{ _id: false, message: String, createdAt: Date }],
    nextAIRequest: { type: Date, default: new Date(0) }
}, { timestamps: true });

export const User = mongoose.model("User", userSchema);
