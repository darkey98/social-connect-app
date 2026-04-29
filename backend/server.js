import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import postRoutes from "./routes/post.routes.js";
import userRoutes from "./routes/user.routes.js";
import dotenv from "dotenv"
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(postRoutes);
app.use(userRoutes);
app.use(express.static("uploads"));

const start = async () => {
  try {
    await mongoose.connect(
      process.env.MONGO_DB_URL
    );
    console.log("Database connected successfully ✅");
    app.listen(9090, () => {
      console.log("Server is running on port 9090 🚀");
    });
  } catch (error) {
    console.error("Database connection failed ❌", error);
  }
};
start();
