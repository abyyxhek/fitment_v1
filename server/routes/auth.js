import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import asyncWrapper from "../utils/asyncWrapper.js";
import { validateBody } from "../middleware/validate.js";
import { signupSchema, loginSchema } from "../validation/authSchemas.js";

const router = express.Router();

// @route   POST /api/auth/signup
// @desc    Register new user
router.post(
  "/signup",
  validateBody(signupSchema),
  asyncWrapper(async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = new User({ name, email, passwordHash: hashedPassword });
    await user.save();
    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not configured.');
      return res.status(500).json({ error: 'Server configuration error.' });
    }
    const token = jwt.sign({ sub: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.status(201).json({ token });
  })
);

// @route   POST /api/auth/login
// @desc    Authenticate user and return JWT
router.post(
  "/login",
  validateBody(loginSchema),
  asyncWrapper(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }
    const user = await User.findOne({ email }).select("+passwordHash");
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is not configured.');
  return res.status(500).json({ error: 'Server configuration error.' });
}
const token = jwt.sign({ sub: user._id }, process.env.JWT_SECRET, {
  expiresIn: "7d",
});
    res.json({ token });
  })
);

export default router;
