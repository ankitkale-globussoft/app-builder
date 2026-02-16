// backend/config/db.js
// MongoDB connection utility using Mongoose.
// Exports an async function `connectDB` that connects to the MongoDB instance
// using the connection string defined in the environment variable `MONGO_URI`.
// On successful connection it logs a success message. On failure it logs the
// error and terminates the process.

import mongoose from 'mongoose';

/**
 * Connect to MongoDB using Mongoose.
 * Reads the connection string from `process.env.MONGO_URI`.
 * Exits the process on failure.
 */
export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('MONGO_URI environment variable not set.');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri, {
      // Mongoose 7+ uses the new URL parser and unified topology by default.
      // Additional options can be added here if needed.
    });
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  }
};
