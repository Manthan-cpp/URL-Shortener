import wrapAsync from "../utils/tryCatchWrapper.js";
import { registerUser, loginUser } from "../services/auth.service.js";
import { BadRequestError } from "../utils/errorHandler.js";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60, // 1 hour
};

export const register = wrapAsync(async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        throw new BadRequestError("Name, email and password are required");
    }

    const { token, user } = await registerUser({ name, email, password });
    res.cookie("accessToken", token, cookieOptions);
    res.status(201).json({ success: true, user, message: "Registered successfully" });
});

export const login = wrapAsync(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw new BadRequestError("Email and password are required");
    }

    const { token, user } = await loginUser({ email, password });
    res.cookie("accessToken", token, cookieOptions);
    res.status(200).json({ success: true, user, message: "Logged in successfully" });
});

export const logout = wrapAsync(async (req, res) => {
    res.clearCookie("accessToken", cookieOptions);
    res.status(200).json({ success: true, message: "Logged out successfully" });
});

export const getCurrentUser = wrapAsync(async (req, res) => {
    res.status(200).json({ success: true, user: req.user });
});