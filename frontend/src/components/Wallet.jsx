import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../contexts/AuthContext';

const Wallet = () => {
  const { user } = useContext(AuthContext);
  const [portfolio, setPortfolio] = useState(null);
  const [prices, setPrices] = useState({});
  const [walletAddress, setWalletAddress] = useState('0x742d35Cc6634C0532925a3b844Bc454e4438f44e');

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

  const totalValue = portfolio?.holdings?.reduce((total, holding) =>
    total + (holding.amount * (prices[holding.crypto]?.usd || 0)), 0) || 0;

  useEffect(() => {
    const loadData = async () => {
      await loadPortfolio();
      await loadPrices();
    };
    loadData();
  }, []);

  const generateNewAddress = () => {
    const chars = '0123456789abcdef';
    let address = '0x';
    for (let i = 0; i < 40; i++) {
      address += chars[Math.floor(Math.random() * chars.length)];
    }
    setWalletAddress(address);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <span className="text-2xl">💰</span>
          Wallet
        </h3>
      </div>

      <div className="p-6">
        {/* Wallet Address */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-gray-700">
              Wallet Address
            </label>
            <button
              onClick={generateNewAddress}
              className="text-xs text-blue-600 hover:text-blue-800 underline bg-transparent border-none cursor-pointer"
            >
              Generate New
            </button>
          </div>
          <div className="bg-gray-50 px-3 py-3 rounded-md font-mono text-sm text-gray-700 break-all">
            {walletAddress}
          </div>
        </div>

        {/* Balance Summary */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">
            Balance Summary
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-sky-50 p-4 rounded-lg border border-sky-200">
              <div className="text-xs text-sky-900 mb-1">USD Balance</div>
              <div className="text-xl font-bold text-sky-900">
                ${user?.balance?.toFixed(2) || '0.00'}
              </div>
            </div>
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <div className="text-xs text-amber-900 mb-1">Crypto Value</div>
              <div className="text-xl font-bold text-amber-900">
                ${totalValue.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Holdings Details */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">
            Holdings
          </h4>
          <div className="space-y-2">
            {portfolio?.holdings?.map((holding, index) => {
              const currentValue = holding.amount * (prices[holding.crypto]?.usd || 0);
              const percentage = totalValue > 0 ? (currentValue / totalValue) * 100 : 0;

              return (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {holding.symbol}
                    </div>
                    <div className="text-xs text-gray-500">
                      {holding.amount.toFixed(6)} units
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      ${currentValue.toFixed(2)}
                    </div>
                    <div className="text-xs text-green-600">
                      {percentage.toFixed(1)}% of portfolio
                    </div>
                  </div>
                </div>
              );
            })}
            {(!portfolio?.holdings || portfolio.holdings.length === 0) && (
              <div className="text-center py-8 text-gray-500 italic">
                No crypto holdings yet. Start trading to build your portfolio!
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-3 bg-gray-100 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-200 transition-colors">
              📥 Deposit USD
            </button>
            <button className="p-3 bg-gray-100 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-200 transition-colors">
              📤 Withdraw USD
            </button>
            <button className="p-3 bg-gray-100 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-200 transition-colors">
              🔄 Transfer Crypto
            </button>
            <button className="p-3 bg-gray-100 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-200 transition-colors">
              📊 View History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
