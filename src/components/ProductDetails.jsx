import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetails({ products, cart, updateQuantity, addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const p = products.find((item) => item.id === parseInt(id));
    setProduct(p);
  }, [id, products]);

  if (!product) return (
    <div>
      <h2>Product not found</h2>
      <Link to="/">Go back to products</Link>
    </div>
  );

  const cartItem = cart.find((c) => c.id === product.id);
  const qty = cartItem ? cartItem.quantity : 0;

  function inc() { updateQuantity(product.id, qty + 1); }
  function dec() { updateQuantity(product.id, qty - 1); }

  return (
    <div className="product-details-container">
      <div className="product-details-card">
        <img src={product.image} alt={product.name} className="details-image" />

        <div className="details-info">
          <h2 className="details-title">{product.name}</h2>
          <p className="details-price">₹{product.price}</p>
          <p className="details-description">
            {product.description ?? "This is a high-quality product with excellent durability."}
          </p>

          <div className="details-actions">
            {qty === 0 ? (
              <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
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
      </div>
    </div>
  );
}
