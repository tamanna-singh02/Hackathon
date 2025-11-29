import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }
    
    addToCart(product);
  };

  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <div className="product-image">
        <img 
          src={product.images && product.images.length > 0 
            ? `http://localhost:5000/${product.images[0]}` 
            : '/placeholder-image.jpg'
          } 
          alt={product.title}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&h=300&fit=crop';
          }}
        />
        {product.status === 'sold' && (
          <div className="sold-badge">Sold</div>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
          <span className="product-condition">{product.condition}</span>
        </div>
        
        <div className="product-seller">
          <span>{product.seller?.name || 'Unknown Seller'}</span>
          <span>{product.location}</span>
        </div>
        
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          {product.status === 'available' && (
            <button 
              onClick={handleAddToCart}
              className="add-to-cart-btn"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;