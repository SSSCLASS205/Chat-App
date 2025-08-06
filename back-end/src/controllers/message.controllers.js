import Message from "../models/messages.js";
import User from "../models/User.js";
import cloudinary from "../lib/cloudinary.js";
import { getSocketId, io } from "../lib/scoket.js";
let getAllUsers = async (req, res, next) => {
  try {
    let UserId = req.user._id;
    let filteredUsers = await User.find({ _id: { $ne: UserId } }).select(
      "-password"
    );
    return res.status(200).json({ Users: filteredUsers });
  } catch (error) {
    console.log("error in getAllUsers:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
let getAllMessage = async (req, res, next) => {
  try {
    const { id: friendId } = req.params;
    const UserId = req.user._id;

    const messages = await Message.find({
      $or: [
        { from: UserId, to: friendId },
        { from: friendId, to: UserId },
      ],
    }).sort({ createdAt: 1 });

    return res.status(200).json({ messages });
  } catch (error) {
    console.log("error in getAllMessage:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

let sendMessage = async (req, res, next) => {
  try {
    const { text, picture } = req.body;
    const userId = req.user._id;
    const { id: friendId } = req.params;

    let pictureId;

    if (picture) {
      const cloudinaryReturned = await cloudinary.uploader.upload(picture);
      pictureId = cloudinaryReturned.secure_url;
    }
    let message;
    if (text && pictureId) {
      message = await Message.create({
        from: userId,
        to: friendId,
        Picture: pictureId,
        text,
      });
    } else if (pictureId) {
      message = await Message.create({
        from: userId,
        to: friendId,
        Picture: pictureId,
      });
    } else {
      message = await Message.create({
        from: userId,
        to: friendId,
        text,
      });
    }
    const socketId = getSocketId(friendId);
    if (socketId) io.to(socketId).emit("send-message", message);

    return res.status(200).json(message);
  } catch (error) {
    console.log("error in send Message:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export { getAllUsers, getAllMessage, sendMessage };
