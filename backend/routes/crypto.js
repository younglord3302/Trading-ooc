const express = require("express");
const axios = require("axios");

const router = express.Router();

// Get crypto prices
router.get("/prices", async (req, res) => {
  try {
    const { ids } = req.query; // comma-separated list of crypto ids
    const response = await axios.get("https://api.coingecko.com/api/v3/simple/price", {
      params: {
        ids: ids || "bitcoin,ethereum",
        vs_currencies: "usd",
        include_24hr_change: true,
      },
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching prices", error: error.message });
  }
});

// Get crypto list
router.get("/list", async (req, res) => {
  try {
    const response = await axios.get("https://api.coingecko.com/api/v3/coins/list");
    res.json(response.data.slice(0, 100)); // Limit to first 100
  } catch (error) {
    res.status(500).json({ message: "Error fetching crypto list", error: error.message });
  }
});

// Get crypto details
router.get("/details/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: true,
      },
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching crypto details", error: error.message });
  }
});

module.exports = router;
