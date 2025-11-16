import express from "express";
import {
  addOrder,
  deleteOrder,
  getAllorders,
  getOrders,
  updateStatus,
} from "../controllers/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const orderRouter = express.Router();

orderRouter.post("/", authMiddleware, addOrder);
orderRouter.get("/", authMiddleware, getAllorders);
orderRouter.get("/my-order", authMiddleware, getOrders);
orderRouter.patch("/:id", authMiddleware, updateStatus);
orderRouter.delete("/:id", authMiddleware, deleteOrder);
export default orderRouter;
