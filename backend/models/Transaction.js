const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['buy', 'sell'],
    required: true,
  },
  crypto: {
    type: String, // e.g., 'bitcoin'
    required: true,
  },
  symbol: {
    type: String, // e.g., 'BTC'
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  price: {
    type: Number, // Price per unit at time of transaction
    required: true,
  },
  total: {
    type: Number, // Total value of transaction
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Transaction', transactionSchema);
