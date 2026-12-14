import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/mongo.config.js";
import short_url from "./src/routes/short_url.route.js";
import {redirectFromShortUrl} from "./src/contoller/short_url.controller.js";
import {errorHandler} from "./src/utils/errorHandler.js";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/auth.routes.js";
import userRoutes from "./src/routes/user.routes.js";
import cors from "cors";

dotenv.config();
const app=express();

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use(express.urlencoded({extended:true}));
app.use("/api/create",short_url);

app.get("/:id",redirectFromShortUrl);
app.use(errorHandler);
app.listen(3000,()=>{
    connectDB();
    console.log("Server is running on port 3000");
});