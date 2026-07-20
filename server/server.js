import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import matchLimiter from "./middleware/rateLimiter.js";
import authRoutes from "./routes/auth.js";
import resumeRoutes from "./routes/resume.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
const corsOptions = { origin: process.env.CLIENT_ORIGIN || "http://localhost:5173", credentials: true };
app.use(cors(corsOptions)); // restricted CORS
app.use(matchLimiter);

// Connect to MongoDB
connectDB();

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Auth routes
app.use("/api/auth", authRoutes);

// Resume upload route (protected)
app.use("/api/resume", resumeRoutes);

// Global error handler (must be after all routes)
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
