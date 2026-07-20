// server/validation/resumeSchemas.js
import Joi from "joi";

// For multipart/form-data, we just check that no unexpected fields are sent in body
export const resumeSchema = Joi.object({}).unknown(false);
