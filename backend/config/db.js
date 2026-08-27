import mongoose from 'mongoose';

let isConnected = false;

/**
 * Connect to MongoDB if MONGO_URI is provided.
 * Gracefully no-ops if MONGO_URI is absent or connection fails,
 * ensuring the core MVP never crashes.
 */
export async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.log('[DB] No MONGO_URI provided. Running in zero-database memory mode.');
    return null;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    isConnected = true;
    console.log(`[DB] Connected to MongoDB: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.warn(`[DB] MongoDB connection failed (${error.message}). Continuing without database persistence.`);
    isConnected = false;
    return null;
  }
}

export function isDbConnected() {
  return isConnected && mongoose.connection.readyState === 1;
}
