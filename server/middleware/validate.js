// server/middleware/validate.js
// Middleware to validate request bodies using Joi schemas
import Joi from "joi";

export const validateBody = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
      const details = error.details.map((d) => d.message).join(", ");
      return res.status(400).json({ error: `Validation error: ${details}` });
    }
    // Replace req.body with the validated and sanitized value
    req.body = value;
    next();
  };
};
