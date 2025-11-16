import express from "express";

import { upload } from "../util/handleImage.js";
import {
  createItem,
  deleteItem,
  getAllItems,
  getItemById,
  updateItem,
} from "../controllers/itemController.js";
import authMiddleware from "../middleware/authMiddleware.js";
const itemRouter = express.Router();
itemRouter.post("/create", authMiddleware, upload.single("image"), createItem);
itemRouter.get("/items", authMiddleware, getAllItems);
itemRouter.patch("/:id", authMiddleware, updateItem);
itemRouter.delete("/:id", authMiddleware, deleteItem);
itemRouter.get("/:id", authMiddleware, getItemById);

export default itemRouter;
