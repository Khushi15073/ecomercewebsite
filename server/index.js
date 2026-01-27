import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/connection.js";
import userRouter from "./routes/userRoute.js";
import productRoute from "./routes/productRoute.js";
import orderRoute from "./routes/orderRoute.js";
import cors from "cors";

dotenv.config();

const PORT = process.env.PORT;


const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use("/api/orders", orderRoute);
app.use("/api/users", userRouter);
app.use("/api/products", productRoute);

connectDB();
app.listen(PORT, () => {
  console.log(`server running at port ${PORT}`);
});
