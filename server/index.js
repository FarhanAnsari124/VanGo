import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import authRouter from "./routes/auth.route.js";
import userRouter from "./routes/user.route.js";
import vanRouter from "./routes/van.route.js"
import cors from "cors";
import { connectDb } from "./config/db.js";
dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(cookieParser());
app.use(cors());
app.use("/api/v1", authRouter);
app.use("/api/v1", userRouter);
app.use("/api/v1", vanRouter);

app.get("/health", (req, res) => {
  res.json({
    success: true,
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectDb();
});
