import mongoose from "mongoose";

async function connect() {
  try {
    console.log(process.env.MONGO_URI)
    await mongoose.connect(process.env.MONGO_URI);
    console.log("database connected")
  } catch (error) {
    console.log(error)
  }
}

export default connect;
