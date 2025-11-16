import mongoose from "mongoose";
const cartItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    item: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "item",
      required: true,
    },
    quantity: { type: Number, default: 1 },
  },
  { timestamps: true }
);
export const cartModel =
  mongoose.models.cartItem || mongoose.model("cartItem", cartItemSchema);
