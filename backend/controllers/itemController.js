import itemModel from "../models/itemModel.js";

export const createItem = async (req, res) => {
  try {
    const { price, name, description, rating, category, hearts } = req.body;
    const imageUrl =
      req.protocol + "://" + req.get("host") + "/uploads/" + req.file.filename;

    const total = Number(price) * 1;
    const newItem = new itemModel({
      name: name,
      price: price,
      rating: rating,
      hearts: hearts,
      image: imageUrl,
      total: total,
      description: description,
    });
    const item = await newItem.save();
    res
      .status(201)
      .json({ success: true, message: "item added successfully." });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ success: false, message: "item already exists." });
    }
    res.json({ success: false, message: "server error / db error" });
  }
};

export const getAllItems = async (req, res) => {
  try {
    const items = await itemModel.find().sort({ createdAt: -1 });
    res.json({ success: true, data: items });
  } catch (error) {}
};

export const deleteItem = async (req, res) => {
  try {
    const remove = await itemModel.findByIdAndDelete(req.params.id);
    if (!remove) {
      return res.json({ success: false, message: "item not found" });
    }
    res.json({
      success: true,
      message: "item deleted successfully.",
    });
  } catch (error) {
    res.json({ success: false, message: "server error" });
  }
};

export const updateItem = async (req, res) => {
  try {
    const item = await itemModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!item) {
      return res.json({ success: false, message: "user not found" });
    }
    res.json({
      success: true,
      message: "item updated successfully",
      data: item,
    });
  } catch (error) {
    res.json({ success: false, message: "server/db error" });
  }
};

export const getItemById = async (req, res) => {
  const { id } = req.params;
  try {
    const item = await itemModel.findById(id);
    if (!item) {
      return res.json({ success: false, message: "user not found" });
    }
    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.json({ success: false, message: "server/db error" });
  }
};
