import express from "express";
import { placeOrder } from "../controllers/orderController.js";
import { getOrders } from "../controllers/orderController.js";
const router = express.Router();

router.post("/place", placeOrder);
router.get("/", getOrders);



export default router;
