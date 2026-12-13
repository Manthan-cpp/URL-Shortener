import { createUser, findUserByEmail, findUserByEmailWithPassword } from "../dao/user.dao.js";
import { ConflictError, BadRequestError } from "../utils/errorHandler.js";
import { signToken } from "../utils/helper.js";

export const registerUser = async ({ name, email, password }) => {
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
        throw new ConflictError("User already exists");
    }

    const newUser = await createUser({ name, email, password });
    const token = signToken({ id: newUser._id });
    newUser.password = undefined;

    return { token, user: newUser };
};

export const loginUser = async ({ email, password }) => {
    const user = await findUserByEmailWithPassword(email);
    if (!user || !(await user.comparePassword(password))) {
        throw new BadRequestError("Invalid email or password");
    }

    const token = signToken({ id: user._id });
    user.password = undefined;

    return { token, user };
};