import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_STRING);
    console.log("DB Connected successfully");
  } catch (error) {
    console.log("DB connection failed", error);
  }
};

export default connectDB;
