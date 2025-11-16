import mongoose from "mongoose";
const orderItemSchema = new mongoose.Schema(
  {
    item: {
      name: { type: String },
      price: { type: Number },
    },
    quantity: { type: Number },
  },
  { _id: true }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    email: { type: String, required: true },
    fullName: { type: String, required: true },
    address: {
      city: { type: String, required: true },
      street: { type: String, required: true },
    },
    phoneNumber: { type: String, required: true },
    items: [orderItemSchema],
    paymentMethod: {
      type: String,
      enum: ["cod", "online"],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },
    total: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["processing", "outForDelivery", "delivered"],

      default: "processing",
    },
  },
  { timestamps: true }
);
const orderModel =
  mongoose.models.order || mongoose.model("order", orderSchema);
export default orderModel;
