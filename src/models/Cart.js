import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema(
  {
    dish_id: { type: String, required: true },
    restaurant_id: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const cartSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    restaurant_id: { type: String, default: null },
    items: { type: [cartItemSchema], default: [] },
    // Stores the active confirmation_id from preview_order
    pending_confirmation: {
      id: String,
      cart_hash: String,
      total: Number,
      expires_at: Date,
      requires_high_value_confirm: Boolean,
      high_value_prompted_at: Date,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Cart", cartSchema);