import React, { useState } from 'react';
import { adminLogin } from '../api';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await adminLogin({ username, password });
      console.log(res); // debug API response

      if (res && res.token) {
        // Store token in localStorage for admin session
        localStorage.setItem('adminToken', res.token);
        nav('/admin'); // navigate to admin panel
      } else {
        alert(res.message || 'Invalid credentials');
      }
    } catch (err) {
      console.error(err);
      alert('Admin login failed due to server error');
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h3>Admin Login</h3>
      <input
        className="input"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        required
      />
      <input
        className="input"
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />
      <button className="btn" type="submit">Login as Admin</button>
    </form>
  );
}
