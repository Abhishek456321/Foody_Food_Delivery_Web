import { cartModel } from "../models/cartModel.js";

export const getCart = async (req, res) => {
  try {
    const items = await cartModel.find({ user: req.user._id }).populate("item");
    if (items) {
      const data = items.map((i) => ({
        _id: i._id,
        item: i.item,
        quantity: i.quantity,
      }));
      res.json(data);
    }
  } catch (error) {
    res.json({ success: false, message: "server error" });
  }
};

export const addToCart = async (req, res) => {
  try {
    const item = await cartModel.findOne({
      user: req.user._id,
      item: req.body.item,
    });
    if (!item) {
      const nItem = new cartModel({
        user: req.user._id,
        item: req.body.item,
        quantity: 1,
      });
      const newItem = await nItem.save();
      return res.json({
        success: true,
        message: "Added to cart successfully.",
      });
    }
    const updatedcart = await cartModel.findOneAndUpdate(
      { user: req.user._id, item: req.body.item },
      { $inc: { quantity: 1 } },
      { new: true, upsert: false }
    );
    if (updatedcart) {
      // const items = await cartModel
      //   .find({ user: req.user._id })
      //   .populate("item");
      // const data = items.map((i) => ({
      //   _id: i._id,
      //   item: i.item,
      //   quantity: i.quantity,
      // }));
      res.json({ success: true, message: "+1 cart successfully", data });
    }
  } catch (error) {
    res.json({ success: false, message: "server/db error" });
  }
};

export const subFromCart = async (req, res) => {
  try {
    const item = await cartModel.findOne({
      user: req.user._id,
      item: req.body.item,
    });
    if (item.quantity > 1) {
      const updatedcart = await cartModel.findOneAndUpdate(
        { user: req.user._id, item: req.body.item },
        { $inc: { quantity: -1 } },
        { new: true, upsert: false }
      );
      if (updatedcart) {
        // const items = await cartModel
        //   .find({ user: req.user._id })
        //   .populate("item");
        // const data = items.map((i) => ({
        //   _id: i._id,
        //   item: i.item,
        //   quantity: i.quantity,
        // }));
        return res.json({
          success: true,
          message: "-1 cart successfully",
          data,
        });
      }
    } else {
      try {
        const deletedItem = await cartModel.findOneAndDelete({
          user: req.user._id,
          item: req.body.item,
        });
        if (deletedItem) {
          return res.json({
            success: true,
            message: "item deleted successfully.",
          });
        }
      } catch (error) {
        res.json({ success: false, message: "server/db error." });
      }
    }
  } catch (error) {
    res.json({ success: false, message: "server/db error." });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const deletedItem = await cartModel.findOneAndDelete({
      user: req.user._id,
      item: req.body.item,
    });
    if (deletedItem) {
      return res.json({
        success: true,
        message: "item deleted successfully.",
      });
    }
  } catch (error) {
    res.json({ success: false, message: "server/db error." });
  }
};
export const deleteAll = async (req, res) => {
  try {
    const deletedItem = await cartModel.deleteMany({
      user: req.user._id,
    });
    if (deletedItem) {
      return res.json({
        success: true,
        message: "cart emptied.",
      });
    }
  } catch (error) {
    res.json({ success: false, message: "server/db error." });
  }
};
