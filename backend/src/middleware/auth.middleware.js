import { verifyToken } from "../utils/helper.js";
import { findUserById } from "../dao/user.dao.js";
import { UnauthorizedError } from "../utils/errorHandler.js";
import wrapAsync from "../utils/tryCatchWrapper.js";

export const authMiddleware = wrapAsync(async (req, res, next) => {
    const token = req.cookies.accessToken;
    if (!token) {
        throw new UnauthorizedError("Unauthorized: No token provided");
    }

    let decoded;
    try {
        decoded = verifyToken(token);
    } catch (err) {
        throw new UnauthorizedError("Unauthorized: Invalid or expired token");
    }

    const user = await findUserById(decoded.id);
    if (!user) {
        throw new UnauthorizedError("Unauthorized: User not found");
    }

    req.user = user;
    next();
});

export const attachUser = async (req, res, next) => {
    const token = req.cookies.accessToken;
    if (!token) return next();

    try {
        const decoded = verifyToken(token);
        const user = await findUserById(decoded.id);
        if (user) req.user = user;
    } catch (err) {
        //we proceed without attaching the user if the token is invalid or expired
    }
    next();
};