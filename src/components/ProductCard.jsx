import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, cart, updateQuantity, addToCart }) {
  const imgSrc = product.image || 'https://via.placeholder.com/300x140';
  const cartItem = cart.find(item => item.id === product.id);
  const qty = cartItem ? cartItem.quantity : 0;

  function inc() { updateQuantity(product.id, qty + 1); }
  function dec() { updateQuantity(product.id, qty - 1); }

  return (
    <div className="card product-card">
      {/* Navigate to Product Details page */}
      <Link to={`/product/${product.id}`}>
        <img src={imgSrc} alt={product.name} className="product-img" />
      </Link>

      <h4>
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          {product.name}
        </Link>
      </h4>

      <p className="product-description">{product.description}</p>

      <div className="row product-row">
        <strong>₹{product.price}</strong>

        {qty === 0 ? (
          <button className="btn small" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        ) : (
          <div className="control-actions">
            <button className="qty-btn" onClick={dec}>−</button>
            <span className="qty-number">{qty}</span>
            <button className="qty-btn" onClick={inc}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}
