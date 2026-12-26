import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, default: "Twiggy User" },
    city: { type: String, default: "Bengaluru" },
    address: { type: String, default: "MG Road, City Center" },
    lat: { type: Number, default: 12.9716 },
    lng: { type: Number, default: 77.5946 },
    diet: {
      type: String,
      enum: ["veg", "jain", "eggetarian", "nonveg"],
      default: "veg",
    },
    allergens: { type: [String], default: [] },
    budget: { type: Number, default: 500 },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);