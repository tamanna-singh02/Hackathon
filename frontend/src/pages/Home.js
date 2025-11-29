import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { homeAPI } from '../services/auth';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      setLoading(true);
      const response = await homeAPI.getHomeData();
      setHomeData(response.data.data);
    } catch (err) {
      setError('Failed to load home data');
      console.error('Error fetching home data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="home-loading">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-error">
        <p>{error}</p>
        <button onClick={fetchHomeData}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to MarketPlace</h1>
          <p>Buy and sell everything from used cars to mobile phones and computers, or search for property, jobs and more</p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
            <Link to="/sell" className="btn btn-secondary">
              Sell Something
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {homeData?.featuredProducts && homeData.featuredProducts.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <h2>Featured Products</h2>
            <div className="products-grid">
              {homeData.featuredProducts.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      {homeData?.productsByCategory && (
        <section className="categories-section">
          <div className="container">
            <h2>Browse by Category</h2>
            <div className="categories-grid">
              {Object.entries(homeData.productsByCategory).map(([category, products]) => (
                <div key={category} className="category-card">
                  <h3>{category}</h3>
                  <p>{products.length} products available</p>
                  <Link to={`/products?category=${category}`} className="btn btn-outline">
                    View All
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;