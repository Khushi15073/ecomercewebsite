import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const URL = process.env.MONGO_URI;   
async function ConnectDB() {
  try {
    await mongoose.connect(URL);
    console.log("DataBase connected successfully");
  } catch (error) {
    console.log("error in DataBase Connection", error);
  }
}

export default ConnectDB;
