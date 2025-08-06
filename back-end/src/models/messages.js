import mongoose from "mongoose";
const { Schema, model } = mongoose;

let MessageScheme = new Schema(
  {
    from: {
      type: mongoose.Types.ObjectId,
      required: true,
      ref: "User",
    },
    to: {
      type: mongoose.Types.ObjectId,
      required: true,
      ref: "User",
    },
    text: {
      type: String,
    },
    Picture: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default model("Message", MessageScheme);
