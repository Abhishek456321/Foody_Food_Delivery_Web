// placing order

import orderModel from "../models/orderModel.js";

export const addOrder = async (req, res) => {
  try {
    const {
      email,
      fullName,
      city,
      street,
      phoneNumber,
      items,
      paymentMethod,
      paymentStatus,
      status,
      total,
    } = req.body;
    const userId = req.user._id;
    const item = new orderModel({
      user: userId,
      email,
      fullName,
      address: { city, street },
      phoneNumber,
      items,
      paymentMethod,
      paymentStatus,

      total,
    });
    const stat = await item.save();
    if (!stat) {
      return res.json({ success: false, message: "order failed to place ." });
    }
    res.json({ success: true, message: "order placed successfully." });
  } catch (error) {
    res.json({ success: false, message: "server/db error." });
  }
};
export const getOrders = async (req, res) => {
  try {
    const id = req.user._id;
    const items = await orderModel.find({ user: id });
    if (!items) {
      return res.json({ success: false, message: "no orders." });
    }
    return res.json({ success: true, data: items });
  } catch (error) {
    return res.json({ success: false, message: "server/db error." });
  }
};

export const getAllorders = async (req, res) => {
  try {
    const items = await orderModel.find();
    if (!items) {
      return res.json({ success: false, message: "no orders." });
    }
    res.json({ success: true, data: items });
  } catch (error) {
    return res.json({ success: false, message: "server/db error." });
  }
};

export const updateStatus = async (req, res) => {
  const order = await orderModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!order) {
    return res.json({ success: false, message: "order not found" });
  }
  res.json({ success: true, message: "status updated successfully." });
};

export const deleteOrder = async (req, res) => {
  try {
    const item = await orderModel.findByIdAndDelete(req.params.id);
    if (item) {
      return res.json({ success: true, message: "order deleted successfully" });
    }
  } catch (error) {
    return res.json({ success: false, message: "server/db error" });
  }
};
