import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import { userRouter, adminRouter, courseRouter } from "./Routes/index.js";
import { errorHandler } from "./Middlewares/errorHandler.js";

const app = express();
app.use(express.json());

const MONGO_DB_URL = process.env.MONGO_DB_URL;
const PORT = process.env.PORT || 3000;

app.use("/user", userRouter);
app.use("/admin", adminRouter);
app.use("/courses", courseRouter);

app.use(errorHandler);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

mongoose
  .connect(MONGO_DB_URL)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
    process.exit(1);
  });
