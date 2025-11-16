import express from "express";
import {
  addToCart,
  deleteAll,
  deleteItem,
  getCart,
  subFromCart,
} from "../controllers/cartController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const cartRouter = express.Router();
cartRouter.get("/", authMiddleware, getCart);
cartRouter.post("/add", authMiddleware, addToCart);
cartRouter.post("/sub", authMiddleware, subFromCart);
cartRouter.post("/delete", authMiddleware, deleteItem);
cartRouter.delete("/", authMiddleware, deleteAll);

export default cartRouter;
