import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../contexts/AuthContext';
import { useNotifications } from '../hooks/useNotifications';
import PriceChart from './PriceChart';
import News from './News';
import Wallet from './Wallet';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const { addNotification } = useNotifications();
  const [portfolio, setPortfolio] = useState(null);
  const [prices, setPrices] = useState({});
  const [transactions, setTransactions] = useState([]);
  const [selectedCrypto, setSelectedCrypto] = useState('bitcoin');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const loadPortfolio = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/portfolio');
      setPortfolio(response.data);
    } catch (error) {
      console.error('Error loading portfolio:', error);
    }
  };

  const loadPrices = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/crypto/prices', {
        params: { ids: 'bitcoin,ethereum' }
      });
      setPrices(response.data);
    } catch (error) {
      console.error('Error loading prices:', error);
    }
  };

  const loadTransactions = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/portfolio/transactions');
      setTransactions(response.data);
    } catch (error) {
      console.error('Error loading transactions:', error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await loadPortfolio();
      await loadPrices();
      await loadTransactions();
    };
    loadData();
  }, []);

  const handleBuy = async () => {
    if (!amount || !prices[selectedCrypto]) return;

    setLoading(true);
    try {
      const price = prices[selectedCrypto]?.usd || 0;
      await axios.post('http://localhost:5000/api/trading/buy', {
        crypto: selectedCrypto,
        symbol: selectedCrypto.toUpperCase().substring(0, 3),
        amount: parseFloat(amount),
        price,
      });
      loadPortfolio();
      loadTransactions();
      addNotification(
        `Successfully bought ${amount} ${selectedCrypto.toUpperCase()} for $${(parseFloat(amount) * price).toFixed(2)}`,
        'success'
      );
      setAmount('');
    } catch (error) {
      console.error('Error buying:', error);
      addNotification('Failed to complete purchase. Please try again.', 'error');
    }
    setLoading(false);
  };

  const handleSell = async () => {
    if (!amount) return;

    setLoading(true);
    try {
      const price = prices[selectedCrypto]?.usd || 0;
      await axios.post('http://localhost:5000/api/trading/sell', {
        crypto: selectedCrypto,
        amount: parseFloat(amount),
        price,
      });
      loadPortfolio();
      loadTransactions();
      addNotification(
        `Successfully sold ${amount} ${selectedCrypto.toUpperCase()} for $${(parseFloat(amount) * price).toFixed(2)}`,
        'success'
      );
      setAmount('');
    } catch (error) {
      console.error('Error selling:', error);
      addNotification('Failed to complete sale. Please try again.', 'error');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-4 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">Crypto Trading Platform</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-700">Welcome, {user?.username}</span>
            <span className="text-green-600 font-semibold">${user?.balance?.toFixed(2)}</span>
            <button
              onClick={logout}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Wallet */}
            <Wallet />
            {/* Portfolio */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">P</span>
                </div>
                <div className="ml-5 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500">Portfolio Value</dt>
                    <dd className="text-lg font-medium text-gray-900">
                      ${portfolio?.holdings?.reduce((total, holding) =>
                        total + (holding.amount * (prices[holding.crypto]?.usd || 0)), 0)?.toFixed(2) || '0.00'}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>

            {/* Trading Form */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Trade</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cryptocurrency</label>
                  <select
                    value={selectedCrypto}
                    onChange={(e) => setSelectedCrypto(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="bitcoin">Bitcoin (BTC)</option>
                    <option value="ethereum">Ethereum (ETH)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Enter amount"
                  />
                </div>
                <div className="text-sm text-gray-600">
                  Current Price: ${prices[selectedCrypto]?.usd?.toFixed(2) || 'N/A'}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleBuy}
                    disabled={loading}
                    className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Buy
                  </button>
                  <button
                    onClick={handleSell}
                    disabled={loading}
                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Sell
                  </button>
                </div>
              </div>
            </div>

            {/* Holdings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Holdings</h3>
              <div className="space-y-3">
                {portfolio?.holdings?.map((holding, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{holding.symbol}</div>
                      <div className="text-sm text-gray-500">{holding.amount.toFixed(4)}</div>
                    </div>
                    <div className="text-sm text-gray-900">
                      ${(holding.amount * (prices[holding.crypto]?.usd || 0)).toFixed(2)}
                    </div>
                  </div>
                ))}
                {(!portfolio?.holdings || portfolio.holdings.length === 0) && (
                  <div className="text-gray-500 text-sm">No holdings yet</div>
                )}
              </div>
            </div>
          </div>

          {/* Price Chart and News Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <PriceChart cryptoId={selectedCrypto} days={7} />
            <News />
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Recent Transactions</h3>
            </div>
            <ul className="divide-y divide-gray-200">
              {transactions.slice(0, 5).map((transaction, index) => (
                <li key={index} className="px-5 py-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        transaction.type === 'buy' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        <span className="text-sm font-medium">
                          {transaction.type === 'buy' ? 'B' : 'S'}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {transaction.type.toUpperCase()} {transaction.symbol}
                        </div>
                        <div className="text-sm text-gray-500">
                          {transaction.amount} @ ${transaction.price}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      ${transaction.total.toFixed(2)}
                    </div>
                  </div>
                </li>
              ))}
              {transactions.length === 0 && (
                <li className="px-5 py-8 text-center text-gray-500 text-sm">
                  No transactions yet
                </li>
              )}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
