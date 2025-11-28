import React, { useEffect, useState } from 'react';
import { 
  fetchAdminOrders, 
  fetchAdminUsers, 
  fetchAdminProducts, 
  fetchAdminSellers, 
  deleteProduct, 
  deleteSeller, 
  updateProduct, 
  addProduct 
} from '../api';
import { useNavigate } from 'react-router-dom';

export default function AdminPanel() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [sellers, setSellers] = useState([]);

  // Modal states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', price: '', image: '' });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addForm, setAddForm] = useState({ name: '', price: '', image: '', description: '', details: '' });

  useEffect(() => {
    loadData();

    if(!localStorage.getItem("adminToken")) {
      navigate("/admin/login");
    }
  }, []);

  const loadData = () => {
    fetchAdminOrders().then(setOrders).catch(console.error);
    fetchAdminUsers().then(setUsers).catch(console.error);
    fetchAdminProducts().then(setProducts).catch(console.error);
    fetchAdminSellers().then(setSellers).catch(console.error);
  }


  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  }


  const handleDeleteProduct = async (id) => {
    if(window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
      loadData();
    }
  }

  const handleDeleteSeller = async (id) => {
    if(window.confirm("Are you sure you want to delete this seller?")) {
      await deleteSeller(id);
      loadData();
    }
  }

  const openEditModal = (product) => {
    setEditingProduct(product);
    setEditForm({ name: product.name, price: product.price, image: product.image });
    setIsEditModalOpen(true);
  }

  const handleEditChange = (e) => {
    setEditForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    await updateProduct(editingProduct.id, {
      name: editForm.name,
      price: editForm.price,
      image: editForm.image,
    });
    setIsEditModalOpen(false);
    setEditingProduct(null);
    loadData();
  }

  const closeModal = () => {
    setIsEditModalOpen(false);
    setEditingProduct(null);
    setIsAddModalOpen(false);
    setAddForm({ name: '', price: '', image: '', description: '', details: '' });
  }

  
  const handleAddChange = (e) => {
    setAddForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    await addProduct(addForm);
    setIsAddModalOpen(false);
    setAddForm({ name: '', price: '', image: '', description: '', details: '' });
    loadData();
  }

  return (
    <div className="admin-container">

      <div className="admin-header">
        <h3>Admin Panel</h3>
        <button className="btn small" onClick={handleLogout}>Logout</button>
      </div>

     
      <button className="btn mt-12" onClick={() => setIsAddModalOpen(true)}>Add Product</button>

      
      <h4 className="mt-12">Products</h4>
      <div className="admin-list">
        {products.map(p => (
          <div key={p.id} className="card">
            <strong>{p.name}</strong>
            <div>Price: ₹{p.price}</div>
            <div>Stock: {p.stock}</div>
            <div>Seller: {p.seller_name}</div>
            <div className="actions">
              <button className="btn small" onClick={() => openEditModal(p)}>Edit</button>
              <button className="btn small danger" onClick={() => handleDeleteProduct(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      
      <h4 className="mt-12">Sellers</h4>
      <div className="admin-list">
        {sellers.map(s => (
          <div key={s.id} className="card">
            {s.name} - {s.email}
            <div className="small">{s.phone}</div>
            <div className="actions">
              <button className="btn small danger" onClick={() => handleDeleteSeller(s.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      
      <h4 className="mt-12">Orders</h4>
      <div className="admin-list">
        {orders.map(o => (
          <div key={o.id} className="card">
            <div><strong>Order #{o.id}</strong> by {o.user_name}</div>
            <div className="small">{new Date(o.created_at).toLocaleString()}</div>
            <div>Total: ₹{o.total}</div>
          </div>
        ))}
      </div>

     
      <h4 className="mt-12">Users</h4>
      <div className="admin-list">
        {users.map(u => (
          <div key={u.id} className="card">
            {u.name} - {u.email}
            {/* <div className="small">{u.created_at}</div> */}
          </div>
        ))}
      </div>

      
      {isEditModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h4>Edit Product</h4>
            <form onSubmit={handleEditSubmit}>
              <label>
                Name:
                <input type="text" name="name" value={editForm.name} onChange={handleEditChange} required />
              </label>
              <label>
                Price:
                <input type="number" name="price" value={editForm.price} onChange={handleEditChange} required />
              </label>
              <label>
                Image URL:
                <input type="text" name="image" value={editForm.image} onChange={handleEditChange} required />
              </label>
              <div className="modal-actions">
                <button className="btn" type="submit">Save</button>
                <button className="btn danger" type="button" onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      
      {isAddModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h4>Add Product</h4>
            <form onSubmit={handleAddSubmit}>
              <label>
                Name:
                <input type="text" name="name" value={addForm.name} onChange={handleAddChange} required />
              </label>
              <label>
                Price:
                <input type="number" name="price" value={addForm.price} onChange={handleAddChange} required />
              </label>
              <label>
                Image URL:
                <input type="text" name="image" value={addForm.image} onChange={handleAddChange} required />
              </label>
              <label>
                Description:
                <textarea name="description" value={addForm.description} onChange={handleAddChange} required />
              </label>
              <label>
                Details:
                <textarea name="details" value={addForm.details} onChange={handleAddChange} required />
              </label>
              <div className="modal-actions">
                <button className="btn" type="submit">Add</button>
                <button className="btn danger" type="button" onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
