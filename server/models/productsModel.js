import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number, required: true },
  category: { type: String },
  brand: { type: String },
   bestseller: { type: Boolean, default: false }
});

const products = mongoose.model("products", ProductSchema);
export default products;
