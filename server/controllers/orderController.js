import Order from "../models/ordersModel.js"


export const placeOrder = async (req, res) => {
  try {
    const { userDetails, cartItems } = req.body;

    const order = await Order.create({
      userDetails: userDetails,
      items: cartItems,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: order,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Order failed",
    });
  }
};
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({});

    res.status(200).json({
      success: true,
      message: "Orders fetched successfully",
      orders,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
    });
  }
};
