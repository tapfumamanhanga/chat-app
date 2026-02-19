import dotenv from "dotenv";
dotenv.config();

import express from "express";

import { connectDB } from "./lib/db.js";

import cookieParser from "cookie-parser";

import cors from "cors";

import authRoutes from "./routes/auth.route.js";

import messageRoutes from "./routes/message.route.js";

const app = express();
const PORT = process.env.PORT;

const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'];

app.use(express.json({ limit: "50mb" }));
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      return callback(new Error('CORS policy violation'), false);
    }
    return callback(null, true);
  },
  credentials: true
}));
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.listen(PORT, () => {
  console.log("Server is running on port:" + PORT);
  connectDB();
});
