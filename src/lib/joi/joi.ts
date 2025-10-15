import Joi from "joi";

export const validateUser = Joi.object({
    username: Joi.string().min(2).required().error(() => new Error("Username has to be at least 2 characters.")),
    email: Joi.string().email().required().error(() => new Error("Invalid email.")),
    password: Joi.string().min(6).max(30).required().error(() => new Error("Password must be at least 6 characters."))
});

export const validateComment = Joi.object({
    message: Joi.string().min(1).required().error(() => new Error("Message must be at least 1 character."))
});