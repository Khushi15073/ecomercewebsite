import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userDetails: {
    firstName: String,
    lastName: String,
    email: String,
    address: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
    phoneNumber: String,
  },

  items: [
    {
      productId: String,
      quantity: Number,
    }
  ],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Order", orderSchema);
