import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";
import connect from "./database/connect.js";
import cookieParser from "cookie-parser";
import MessageRouter from "./routes/message.routes.js";
import cors from "cors";
import { app, server } from "./lib/scoket.js";
dotenv.config();

const PORT = process.env.PORT || 4000;


app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use("/api/auth", authRoutes);
app.use("/api/message", MessageRouter);

server.listen(PORT, () => {
  connect();
  console.log(`Server is running on port ${PORT}`);
});
