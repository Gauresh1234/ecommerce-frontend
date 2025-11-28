import React from 'react';
import { Link } from 'react-router-dom';

export default function Header({ cartCount, user, onLogout }) {
  return (
    <div className="header">

      <Link to="/" className="logo">My E-Shop</Link>

      <div className="nav-actions">
        
       
        <Link to="/admin/login" className="btn small">Admin</Link>

        
        {user ? (
          <>
            <span className="small">Hi, {user.name || user.email}</span>
            <button className="btn small" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn small">Login</Link>
            <Link to="/signup" className="btn small">Sign up</Link>
          </>
        )}

        {/* Cart */}
        <Link to="/cart" className="btn small">
          Cart <span className="cart-badge">{cartCount}</span>
        </Link>

      </div>
    </div>
  );
}
