const API_BASE = 'http://localhost:5000/api';

async function handleResponse(res) {
  try {
    const data = await res.json();
    if (!res.ok) {
      return { message: data.message || 'Request failed' };
    }
    return data;
  } catch (err) {
    return { message: 'Invalid response from server' };
  }
}

export async function fetchProducts() {
  const res = await fetch(`${API_BASE}/products`);
  return handleResponse(res);
}

export async function fetchProduct(id) {
  const res = await fetch(`${API_BASE}/products/${id}`);
  return handleResponse(res);
}

export async function signup(user) {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  });
  return handleResponse(res);
}

export async function login(creds) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(creds)
  });
  return handleResponse(res);
}

export async function adminLogin(creds) {
  const res = await fetch(`${API_BASE}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(creds)
  });
  return handleResponse(res);
}

export async function placeOrder(order) {
  const res = await fetch(`${API_BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  });
  return handleResponse(res);
}

export async function fetchAdminOrders() {
  const res = await fetch(`${API_BASE}/admin/orders`, {
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('adminToken')}` 
    }
  });
  return handleResponse(res);
}

export async function fetchAdminUsers() {
  const res = await fetch(`${API_BASE}/admin/users`, {
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('adminToken')}` 
    }
  });
  return handleResponse(res);
}
