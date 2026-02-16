// backend/models/Todo.js
// Mongoose schema and model for todo items.
// This model is used by the route handlers in `todos.js`.

import mongoose from 'mongoose';

const { Schema } = mongoose;

// Define the Todo schema with the required fields and options.
const TodoSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    dueDate: {
      type: Date,
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields automatically.
  }
);

// Export the Todo model.
export const Todo = mongoose.model('Todo', TodoSchema);
