import { z } from "zod";

const text = max => z.string().trim().min(1).max(max);
const optional = max => z.string().trim().max(max).default("");
const name = text(60).regex(/^[A-Za-z][A-Za-z .'-]*$/);
const username = text(24).min(3).regex(/^[A-Za-z0-9_]+$/).transform(value => value.toLowerCase());
const password = z.string().min(8).max(100);
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phone = /^03\d{9}$/;
export const signupSchema = z.object({
    name: name.min(2), username, password,
    contact: text(100).refine(value => email.test(value) || phone.test(value), "Enter a valid contact.")
});
export const loginSchema = z.object({ username, password });
export const feedbackSchema = z.object({ message: text(500) });
export const profileSchema = z.object({ name });
export const preferencesSchema = z.object({
    preferredName: name, altEmail: optional(100).refine(value => !value || email.test(value)),
    altPhone: optional(20).refine(value => !value || phone.test(value)),
    age: z.number().int().min(13).max(100),
    makeupStyle: z.array(z.enum(["Natural", "Soft Glam", "Full Glam", "Work/Office"])).min(1).max(4),
    skinType: z.array(z.enum(["Oily", "Dry", "Combination", "Normal", "Sensitive"])).min(1).max(5),
    region: z.enum(["South Asia", "East Asia", "Middle East", "Europe", "North America", "Africa", "Other"]),
    skillLevel: z.enum(["1", "2", "3"]), climate: optional(40),
    occupation: optional(80), gender: optional(40), glasses: optional(20), extraPreferences: optional(500)
});
export const categories = ["Foundation", "Concealer", "Eyeshadow", "Blush", "Mascara", "Eyeliner",
    "Lipstick", "Lip Stain", "Lip Oil", "Loose Powder", "Compact Powder", "Lip Liner", "Setting Spray"];
const cosmeticText = max => text(max).regex(/^[A-Za-z0-9 .&'’()/#,+-]+$/);
export const vaultSchema = z.object({
    brand: cosmeticText(60), productName: cosmeticText(100), shade: cosmeticText(40),
    category: z.enum(categories), quantity: z.number().int().min(1).max(50),
    finish: z.enum(["Matte", "Natural", "Dewy", "Satin", "Shimmer", "Glossy", "Other / not applicable"]),
    favorite: z.boolean()
});
export const wishlistSchema = z.object({ name: text(100), category: z.enum(categories) });

// AI output is validated both after generation and before saving a look.
export const generatedLookSchema = z.object({
    title: text(100), description: text(500), time: z.number().int().min(1).max(240),
    level: z.number().int().min(1).max(3),
    products: z.array(text(200)).min(1).max(20),
    brushes: z.array(text(150)).min(1).max(20),
    steps: z.array(z.object({
        instruction: text(350), product: text(200), brush: text(150), technique: text(350)
    })).min(3).max(15)
});
export const savedLookSchema = generatedLookSchema.extend({
    source: z.enum(["Analyze", "Recreate", "Style"])
});

const imageSchema = z.object({
    mediaType: z.enum(["image/jpeg", "image/png", "image/webp"]),
    data: z.string().min(12).max(2800000).regex(/^[A-Za-z0-9+/]+={0,2}$/)
});
const consent = z.literal(true);
export const aiSchemas = {
    analyze: z.object({
        consent, image: imageSchema, lookType: text(100),
        skill: z.enum(["beginner", "intermediate", "advanced"]),
        skin: z.enum(["normal", "dry", "oily", "combination", "sensitive"]),
        details: optional(500)
    }),
    recreate: z.object({
        consent, image: imageSchema, notes: optional(500),
        vault: z.boolean(), preferences: z.boolean(), suggest: z.boolean()
    }),
    style: z.object({
        consent, image: imageSchema.optional(), occasion: optional(100),
        outfit: optional(300), time: z.enum(["Daytime", "Nighttime"]), theme: optional(100)
    }).refine(value => value.image || value.occasion || value.outfit || value.theme,
        "Describe an occasion, outfit or theme, or upload a photo.")
};

// Check the actual file signature, not only the user-supplied filename/MIME type.
export function decodeImage(image) {
    if (!image) return null;
    const bytes = Buffer.from(image.data, "base64");
    if (bytes.length > 2 * 1024 * 1024) throw new Error("Maximum image size is 2 MB.");
    const jpeg = bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
    const png = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const webp = bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
    if (!(image.mediaType === "image/jpeg" && jpeg || image.mediaType === "image/png" && png ||
        image.mediaType === "image/webp" && webp)) throw new Error("The uploaded file is not a supported image.");
    return bytes;
}
