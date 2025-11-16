import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/userRouter.js";
import path from "path";
import itemRouter from "./routes/itemRouter.js";
import cartRouter from "./routes/cartRouter.js";
import authMiddleware from "./middleware/authMiddleware.js";
import orderRouter from "./routes/orderRouter.js";
import { createEsewaSignature } from "./util/signature.js";

const app = express();
const port = process.env.PORT || 4000;

// global middleware

app.use(
  cors({
    origin: function (origin, callback) {
      const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"];
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// db conection

connectDB();

//routes

app.get("/", (req, res) => {
  res.send("<h2>Welcome Api working sucessfully.</h2>");
});

app.use("/api/user", userRouter);
app.use("/api/item", itemRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/signature", createEsewaSignature);

// listening

app.listen(port, () => {
  console.log(`Server started at  http://localhost:${port} `);
});
