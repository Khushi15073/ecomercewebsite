import mongoose from "mongoose";
import products from "../models/productsModel.js"
import dotenv from "dotenv";

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

async function updateBestseller() {
  await products.updateMany(
    { rating: { $gte: 4 } },
    { $set: { bestseller: true } }
  );

  console.log("Bestseller updated based on rating");
  mongoose.disconnect();
}

updateBestseller();
