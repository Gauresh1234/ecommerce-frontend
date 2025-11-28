import React, { useState } from 'react';
import { signup } from '../api';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();

    try {
      const res = await signup({ name, email, password });
      console.log(res); // For debugging API response

      // Check if user creation succeeded
      if (res && (res.user || res.token)) { 
        alert('Signup successful! Please login.');
        nav('/login');  // Navigate to login page
      } else {
        alert(res.message || 'Signup failed');
      }
    } catch (err) {
      console.error(err);
      alert('Signup failed due to server error');
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h3>Sign Up</h3>
      <input
        className="input"
        placeholder="Name"
        value={name}
        onChange={e=>setName(e.target.value)}
        required
      />
      <input
        className="input"
        placeholder="Email"
        type="email"
        value={email}
        onChange={e=>setEmail(e.target.value)}
        required
      />
      <input
        className="input"
        placeholder="Password"
        type="password"
        value={password}
        onChange={e=>setPassword(e.target.value)}
        required
      />
      <button className="btn" type="submit">Sign Up</button>
    </form>
  );
}
