import express from "express";
const router = express.Router();
import {handlesignUp ,handlelogin} from "../controllers/userController.js";
import { validateSignup } from "../middleware/validateSignup.js";
import { validateLogin } from "../middleware/validateLogin.js";
router.post("/signup" , validateSignup, handlesignUp)
router.post("/login" , validateLogin, handlelogin)
export default router;
