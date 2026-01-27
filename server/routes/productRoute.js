import express from "express";
import {
  getProductData,
  postData,
  deleteProduct,
  getSingleProduct,
} from "../controllers/productsController.js";

import { validateProduct } from "../middleware/validateProduct.js";

const router = express.Router();

router.get("/", getProductData);
router.post("/", validateProduct, postData);
router.get("/:id", getSingleProduct);
router.delete("/:id", deleteProduct);

export default router;
