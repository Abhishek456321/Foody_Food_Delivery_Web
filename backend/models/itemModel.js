import mongoose from "mongoose";
const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true },

    hearts: { type: Number, required: true, default: 0 },
    rating: { type: Number, required: true, default: 0 },
    price: { type: Number, required: true, default: 0 },
    image: { type: String, required: true },
    total: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);
const itemModel = mongoose.models.item || mongoose.model("item", itemSchema);

export default itemModel;
