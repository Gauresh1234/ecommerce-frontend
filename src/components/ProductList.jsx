import React from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ products, cart, updateQuantity, addToCart }) {
  return (
    <>
      <h2>Products</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            cart={cart}
            updateQuantity={updateQuantity}
            addToCart={addToCart}
          />
        ))}
      </div>
    </>
  );
}
