import express from "express";
import {createShortUrl} from "../contoller/short_url.controller.js";
import {attachUser} from "../middleware/auth.middleware.js";

const router=express.Router();

router.post("/", attachUser, createShortUrl);
export default router;