const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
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
  },
  password: {
    type: String,
    required: true,
  },
  goalName: {
    type: String,
    default: 'Savings Goal',
  },
  goalAmount: {
    type: Number,
    default: 1000,
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
