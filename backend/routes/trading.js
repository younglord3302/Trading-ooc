const express = require("express");
const Portfolio = require("../models/Portfolio");
const Transaction = require("../models/Transaction");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// Buy crypto
router.post("/buy", auth, async (req, res) => {
  try {
    const { crypto, symbol, amount, price } = req.body;
    const total = amount * price;

    // Check if user has enough balance
    if (req.user.balance < total) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    // Update user balance
    req.user.balance -= total;
    await req.user.save();

    // Update portfolio
    let portfolio = await Portfolio.findOne({ user: req.user._id });
    if (!portfolio) {
      portfolio = new Portfolio({ user: req.user._id, holdings: [] });
    }

    const existingHolding = portfolio.holdings.find(h => h.crypto === crypto);
    if (existingHolding) {
      const newAmount = existingHolding.amount + amount;
      const newAvgPrice = ((existingHolding.amount * existingHolding.averagePrice) + total) / newAmount;
      existingHolding.amount = newAmount;
      existingHolding.averagePrice = newAvgPrice;
    } else {
      portfolio.holdings.push({
        crypto,
        symbol,
        amount,
        averagePrice: price,
      });
    }

    portfolio.updatedAt = new Date();
    await portfolio.save();

    // Create transaction record
    const transaction = new Transaction({
      user: req.user._id,
      type: "buy",
      crypto,
      symbol,
      amount,
      price,
      total,
    });
    await transaction.save();

    res.json({
      message: "Purchase successful",
      portfolio,
      balance: req.user.balance,
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Sell crypto
router.post("/sell", auth, async (req, res) => {
  try {
    const { crypto, amount, price } = req.body;
    const total = amount * price;

    // Find portfolio
    const portfolio = await Portfolio.findOne({ user: req.user._id });
    if (!portfolio) {
      return res.status(400).json({ message: "No portfolio found" });
    }

    const holding = portfolio.holdings.find(h => h.crypto === crypto);
    if (!holding || holding.amount < amount) {
      return res.status(400).json({ message: "Insufficient holdings" });
    }

    // Update holdings
    holding.amount -= amount;
    if (holding.amount === 0) {
      portfolio.holdings = portfolio.holdings.filter(h => h.crypto !== crypto);
    }
    portfolio.updatedAt = new Date();
    await portfolio.save();

    // Update user balance
    req.user.balance += total;
    await req.user.save();

    // Create transaction record
    const transaction = new Transaction({
      user: req.user._id,
      type: "sell",
      crypto,
      symbol: holding.symbol,
      amount,
      price,
      total,
    });
    await transaction.save();

    res.json({
      message: "Sale successful",
      portfolio,
      balance: req.user.balance,
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
