import express from "express";
import isAuth from "../middlewares/isAuth.js";
import {
  getAllUsers,
  getAllMessage,
  sendMessage,
} from "../controllers/message.controllers.js";
const MessageRouter = express.Router();

MessageRouter.get("/getAllUsers", isAuth, getAllUsers);
MessageRouter.get("/:id", isAuth, getAllMessage);
MessageRouter.post("/send/:id", isAuth, sendMessage);


export default MessageRouter;
