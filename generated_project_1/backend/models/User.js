// backend/models/User.js
// Mongoose schema and model for user accounts.
// Includes password hashing via bcryptjs and a method to compare passwords.

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const { Schema } = mongoose;

// Regular expression for basic email validation.
const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

const UserSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [emailRegex, 'Please fill a valid email address'],
  },
  password: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Pre‑save hook to hash password if it has been modified (or is new).
UserSchema.pre('save', async function (next) {
  const user = this as any; // TypeScript style cast for clarity; ignored at runtime.
  if (!user.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(user.password, salt);
    user.password = hash;
    next();
  } catch (err) {
    next(err as any);
  }
});

// Method to compare a candidate password with the stored hash.
UserSchema.methods.comparePassword = function (candidatePassword: string) {
  return bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model('User', UserSchema);
