import express from "express";
import dotenv from "dotenv";
import {nanoid} from "nanoid";
import connectDB from "./src/config/mongo.config.js";
import urlSchema from "./src/models/short_url.model.js";
import short_url from "./src/routes/short_url.route.js";
import {redirectFromShortUrl} from "./src/contoller/short_url.controller.js";

dotenv.config();
const app=express();
app.use(express.json());

app.use(express.urlencoded({extended:true}));
app.use("/api/create",short_url);

app.get("/:id",redirectFromShortUrl);

app.listen(3000,()=>{
    connectDB();
    console.log("Server is running on port 3000");
});