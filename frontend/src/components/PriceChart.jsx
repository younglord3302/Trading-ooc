import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const PriceChart = ({ cryptoId = 'bitcoin', days = 7 }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPriceData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch price data from CoinGecko
      const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${cryptoId}/market_chart`, {
        params: {
          vs_currency: 'usd',
          days: days,
          interval: days <= 1 ? 'hourly' : 'daily',
        },
      });

      const prices = response.data.prices;
      const labels = prices.map(([timestamp]) => {
        const date = new Date(timestamp);
        if (days <= 1) {
          return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          });
        } else {
          return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          });
        }
      });

      const data = prices.map(([, price]) => price);

      setChartData({
        labels,
        datasets: [
          {
            label: `${cryptoId.charAt(0).toUpperCase() + cryptoId.slice(1)} Price (USD)`,
            data,
            borderColor: 'rgb(59, 130, 246)',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
          },
        ],
      });
    } catch (err) {
      setError('Failed to fetch price data');
      console.error('Error fetching price data:', err);
    } finally {
      setLoading(false);
    }
  }, [cryptoId, days]);

  useEffect(() => {
    fetchPriceData();
  }, [fetchPriceData]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: `${cryptoId.charAt(0).toUpperCase() + cryptoId.slice(1)} Price Chart (${days} days)`,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value) {
            return '$' + value.toLocaleString();
          },
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-96 flex items-center justify-center">
        <div className="text-gray-600">Loading chart...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-96 flex items-center justify-center">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-96">
      {chartData && <Line data={chartData} options={options} />}
    </div>
  );
};

export default PriceChart;
