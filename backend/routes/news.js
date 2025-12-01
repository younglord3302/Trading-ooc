const express = require('express');
const axios = require('axios');

const router = express.Router();

// Get crypto news
router.get('/', async (req, res) => {
  try {
    // Using a free crypto news API (you might need to replace with a real API key)
    // For demo purposes, we'll simulate news data
    const mockNews = [
      {
        id: 1,
        title: 'Bitcoin Surges Past $90,000 Mark',
        description: 'Bitcoin has reached a new all-time high as institutional adoption continues to grow.',
        url: 'https://example.com/bitcoin-surges',
        publishedAt: new Date().toISOString(),
        source: { name: 'Crypto News' }
      },
      {
        id: 2,
        title: 'Ethereum Network Upgrade Successful',
        description: 'The latest Ethereum upgrade has improved network efficiency by 20%.',
        url: 'https://example.com/ethereum-upgrade',
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
        source: { name: 'Blockchain Today' }
      },
      {
        id: 3,
        title: 'Major Bank Announces Crypto Services',
        description: 'Leading financial institution launches comprehensive cryptocurrency trading services.',
        url: 'https://example.com/bank-crypto-services',
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
        source: { name: 'Finance Daily' }
      },
      {
        id: 4,
        title: 'DeFi Protocol Sees Record TVL',
        description: 'Decentralized finance platform achieves new total value locked milestone.',
        url: 'https://example.com/defi-record-tvl',
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
        source: { name: 'DeFi Pulse' }
      },
      {
        id: 5,
        title: 'Regulatory Clarity Boosts Market Confidence',
        description: 'New regulatory framework provides clearer guidelines for crypto businesses.',
        url: 'https://example.com/regulatory-clarity',
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
        source: { name: 'Crypto Regulation Weekly' }
      }
    ];

    res.json({
      articles: mockNews,
      totalResults: mockNews.length
    });
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ message: 'Error fetching crypto news', error: error.message });
  }
});

module.exports = router;
