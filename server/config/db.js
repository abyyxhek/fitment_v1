import mongoose from 'mongoose';

/**
 * Connect to MongoDB using the MONGO_URI env var.
 * Exits the process on failure so the problem is obvious during local dev.
 */
export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('❌ MONGO_URI is not set. Copy .env.example to .env and configure it.');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri, {
      // These options avoid deprecation warnings on modern drivers.
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
};

export default connectDB;
