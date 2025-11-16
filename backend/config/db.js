import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect("mongodb/path").then(() => {
    console.log("Db connected successfully.");
  });
};
