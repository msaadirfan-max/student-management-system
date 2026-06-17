const mongoose = require('mongoose');

// Define the schema for Student
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    rollNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    class: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      match: /^[0-9]*$/,
      default: '',
    },
  },
  { timestamps: true }
);

// Export the model
module.exports = mongoose.model('Student', studentSchema);
