import React, { useEffect, useState } from 'react';
import { fetchAdminOrders, fetchAdminUsers } from '../api';

export default function AdminPanel() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchAdminOrders().then(setOrders).catch(console.error);
    fetchAdminUsers().then(setUsers).catch(console.error);
  }, []);

  return (
    <div>
      <h3>Admin Panel</h3>

      <h4>Orders</h4>
      <div className="admin-list">
        {orders.map(o => (
          <div key={o.id} className="card">
            <div className="row">
              <div><strong>Order #{o.id}</strong> by {o.user_name || 'Unknown'}</div>
              <div className="small">{new Date(o.created_at).toLocaleString()}</div>
            </div>
            <div className="mt-12">Total: ₹{o.total}</div>
            <div className="mt-12">
              <strong>Items:</strong>
              <ul>
                {o.items && o.items.map(it => <li key={it.id}>{it.product_name} x {it.quantity} @ ₹{it.unit_price}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <h4 className="mt-12">Users</h4>
      <div className="admin-list">
        {users.map(u => <div key={u.id} className="card">{u.name} - {u.email} <div className="small">{u.created_at}</div></div>)}
      </div>
    </div>
  );
}
