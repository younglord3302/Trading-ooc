import React, { useState, useEffect } from 'react';
import axios from 'axios';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('http://localhost:5000/api/news');
      setNews(response.data.articles || []);
    } catch (err) {
      setError('Failed to fetch news');
      console.error('Error fetching news:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <div className="text-gray-600">Loading news...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <span className="text-2xl">📰</span>
          Crypto News
        </h3>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {news.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500">
            No news available
          </div>
        ) : (
          <div>
            {news.map((article, index) => (
              <div
                key={article.id || index}
                className="px-6 py-4 border-b border-gray-100 last:border-b-0 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => window.open(article.url, '_blank')}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-semibold text-gray-900 flex-1 mr-4 leading-tight">
                    {article.title}
                  </h4>
                  <span className="text-sm text-gray-500 flex-shrink-0">
                    {formatDate(article.publishedAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                  {article.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 font-medium">
                    {article.source?.name || 'Unknown Source'}
                  </span>
                  <span className="text-sm text-blue-600 font-medium hover:text-blue-800">
                    Read more →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default News;
