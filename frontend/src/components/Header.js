import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Store, Menu, X, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const handleSellClick = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/sell');
    setMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" onClick={() => setMobileMenuOpen(false)}>
          <Store size={28} />
          <span>MarketPlace</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <Link to="/products" className="nav-link">Browse</Link>
          <button onClick={handleSellClick} className="sell-btn">
            + Sell
          </button>
          
          {user ? (
            <div className="user-section">
              <Link to="/cart" className="cart-link">
                <ShoppingCart size={24} />
                {getTotalItems() > 0 && (
                  <span className="cart-badge">{getTotalItems()}</span>
                )}
              </Link>
              <div className="user-menu">
                <User size={20} />
                <span>{user.name}</span>
                <button onClick={handleLogout} className="logout-btn">
                  <LogOut size={16} />
                </button>
              </div>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link register">Register</Link>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-nav">
          <Link 
            to="/products" 
            className="mobile-nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Browse Products
          </Link>
          
          <button 
            onClick={handleSellClick}
            className="mobile-sell-btn"
          >
            + Sell Product
          </button>

          {user ? (
            <>
              <Link 
                to="/cart" 
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                My Cart ({getTotalItems()})
              </Link>
              <div className="mobile-user-info">
                <User size={20} />
                <span>{user.name}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="mobile-logout-btn"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;