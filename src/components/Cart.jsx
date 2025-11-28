import React from 'react';
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../api';

export default function Cart({ cart, updateQuantity, removeFromCart, clearCart, user, setUser }) {
  const navigate = useNavigate();
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  function inc(item) {
    updateQuantity(item.id, item.quantity + 1);
  }
  function dec(item) {
    const newQty = item.quantity - 1;
    updateQuantity(item.id, newQty);
  }

  async function handleCheckout() {
    if (!user) {
      alert('Please login or signup to place order');
      navigate('/login');
      return;
    }
    const order = {
      userId: user.id,
      items: cart.map(i => ({ product_id: i.id, quantity: i.quantity })),
      total
    };
    const res = await placeOrder(order);
    if (res.orderId) {
      alert('Order placed! Order ID: ' + res.orderId);
      clearCart();
      navigate('/');
    } else {
      alert(res.message || 'Order failed');
    }
  }

  if (!cart.length) return <div className="card"><h3 className="center">Your cart is empty</h3></div>;

  return (
    <div>
      <h3>Your Cart</h3>
      <div className="cart-list">
        {cart.map(item => (
          <div key={item.id} className="card cart-item">
            <div className="left">
              <img src={item.image || 'https://via.placeholder.com/80'} alt={item.name} />
              <div>
                <div className="bold">{item.name}</div>
                <div className="small">₹{item.price}</div>
              </div>
            </div>

            <div className="controls">
              <div className="qty-controls">
                {item.quantity > 0 ? (
                  <>
                    <button className="btn small" onClick={() => dec(item)}>-</button>
                    <div className="qty-num">{item.quantity}</div>
                    <button className="btn small" onClick={() => inc(item)}>+</button>
                  </>
                ) : (
                  <button className="btn small" onClick={() => updateQuantity(item.id, 1)}>Add to cart</button>
                )}
              </div>
              <div style={{ marginTop: 8 }}>
                <button className="btn small" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card mt-12">
        <div className="row">
          <div className="bold">Total:</div>
          <div className="bold">₹{total.toFixed(2)}</div>
        </div>
        <div className="mt-12">
          <button className="btn" onClick={handleCheckout}>Checkout</button>
        </div>
      </div>
    </div>
  );
}
