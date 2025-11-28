import React, { useState, useEffect } from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Header from './components/Header';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';
import ProductDetails from './components/ProductDetails';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { fetchProducts } from './api';

function App() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; } catch (e) { return []; }
  });

  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) || null; } catch (e) { return null; }
  });

  const [products, setProducts] = useState([]);

  // Fetch products once
  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(console.error);
  }, []);

  // Persist cart & user to localStorage
  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('user', JSON.stringify(user)); }, [user]);

  // Cart Functions
  function addToCart(product) {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id);
      if (found) {
        return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  }

  function updateQuantity(productId, qty) {
    setCart(prev => prev
      .map(p => p.id === productId ? { ...p, quantity: qty } : p)
      .filter(p => p.quantity > 0)
    );
  }

  function removeFromCart(productId) {
    setCart(prev => prev.filter(p => p.id !== productId));
  }

  function clearCart() { setCart([]); }

  return (
    <Router>
      <div className="container">
        <Header
          cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
          user={user}
          onLogout={() => { setUser(null); localStorage.removeItem('user'); }}
        />

        <Routes>
          <Route
            path="/"
            element={<ProductList
              cart={cart}
              updateQuantity={updateQuantity}
              addToCart={addToCart}
              products={products}
            />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetails
              products={products}
              cart={cart}
              updateQuantity={updateQuantity}
              addToCart={addToCart}
            />}
          />

          <Route
            path="/cart"
            element={<Cart
              cart={cart}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
              user={user}
              setUser={setUser}
            />}
          />

          <Route path="/login" element={<Login onLogin={(u) => setUser(u)} />} />
          <Route path="/signup" element={<Signup onSignup={(u) => setUser(u)} />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
