// server/validation/authSchemas.js
import Joi from "joi";

export const signupSchema = Joi.object({
  name: Joi.string().trim().min(1).required(),
  email: Joi.string().email({ tlds: { allow: false } }).required(),
  password: Joi.string().min(8).required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email({ tlds: { allow: false } }).required(),
  password: Joi.string().required(),
});
