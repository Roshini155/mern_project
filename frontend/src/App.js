import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    priority: 'medium',
    category: '',
    link: '',
    imageUrl: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [stats, setStats] = useState({ total: 0, purchased: 0, remaining: 0, totalValue: '0.00' });

  // Fetch all items
  const fetchItems = async () => {
    try {
      const response = await axios.get(`${API_URL}/wishlist`);
      setItems(response.data);
      calculateStats(response.data);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const calculateStats = (items) => {
    const total = items.length;
    const purchased = items.filter(item => item.isPurchased).length;
    const totalValue = items.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);
    
    setStats({
      total,
      purchased,
      remaining: total - purchased,
      totalValue: totalValue.toFixed(2)
    });
  };

  // Add sample data
  const addSampleData = async () => {
    try {
      await axios.get(`${API_URL}/seed`);
      fetchItems();
      alert('✅ Sample data added!');
    } catch (error) {
      console.error('Error adding sample data:', error);
      alert('Failed to add sample data');
    }
  };

  // Add new item
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/wishlist`, formData);
      fetchItems();
      setFormData({
        title: '',
        description: '',
        price: '',
        priority: 'medium',
        category: '',
        link: '',
        imageUrl: ''
      });
      setShowForm(false);
      alert('✅ Item added successfully!');
    } catch (error) {
      console.error('Error adding item:', error);
      alert('❌ Failed to add item');
    }
  };

  // Delete item
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`${API_URL}/wishlist/${id}`);
        fetchItems();
      } catch (error) {
        console.error('Error deleting item:', error);
      }
    }
  };

  // Toggle purchased status
  const togglePurchased = async (id, currentStatus) => {
    try {
      await axios.put(`${API_URL}/wishlist/${id}`, {
        isPurchased: !currentStatus
      });
      fetchItems();
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <h1>🎁 My Wishlist</h1>
          <p>Track everything you want to buy - No login required!</p>
        </div>
      </header>

      <div className="container">
        {/* Statistics */}
        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Items</h3>
            <div className="stat-number">{stats.total}</div>
          </div>
          <div className="stat-card">
            <h3>Purchased</h3>
            <div className="stat-number">{stats.purchased}</div>
          </div>
          <div className="stat-card">
            <h3>Remaining</h3>
            <div className="stat-number">{stats.remaining}</div>
          </div>
          <div className="stat-card">
            <h3>Total Value</h3>
            <div className="stat-number">${stats.totalValue}</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="actions">
          <button 
            className="btn btn-primary" 
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✖ Cancel' : '➕ Add New Item'}
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={addSampleData}
          >
            📦 Add Sample Data
          </button>
        </div>

        {/* Add Item Form */}
        {showForm && (
          <div className="form-container">
            <h2>Add New Wishlist Item</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="What do you want to buy?"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Any details about the item"
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label>Priority</label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="e.g., Electronics, Books, Clothing"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Product Link (optional)</label>
                <input
                  type="url"
                  name="link"
                  value={formData.link}
                  onChange={handleChange}
                  placeholder="https://example.com/product"
                />
              </div>

              <div className="form-group">
                <label>Image URL (optional)</label>
                <input
                  type="url"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                Add to Wishlist
              </button>
            </form>
          </div>
        )}

        {/* Wishlist Items */}
        <div className="wishlist-section">
          <h2>My Wishlist ({items.length} items)</h2>
          
          {items.length === 0 ? (
            <div className="empty-state">
              <h3>Your wishlist is empty</h3>
              <p>Start by adding your first item!</p>
              <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                Add Your First Item
              </button>
              <button className="btn btn-secondary" onClick={addSampleData} style={{ marginLeft: '10px' }}>
                Or Add Sample Data
              </button>
            </div>
          ) : (
            <div className="wishlist-grid">
              {items.map((item) => (
                <div key={item.id} className="wishlist-card">
                  {item.imageUrl && (
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      className="item-image"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                      }}
                    />
                  )}
                  
                  <div className="card-content">
                    <div className="card-header">
                      <h3>{item.title}</h3>
                      <span className={`priority-badge priority-${item.priority}`}>
                        {item.priority}
                      </span>
                    </div>
                    
                    {item.description && (
                      <p className="description">{item.description}</p>
                    )}
                    
                    <div className="card-details">
                      <div className="price">${item.price ? parseFloat(item.price).toFixed(2) : '0.00'}</div>
                      
                      {item.category && (
                        <div className="category">
                          <strong>Category:</strong> {item.category}
                        </div>
                      )}
                      
                      <div className={`status ${item.isPurchased ? 'purchased' : 'not-purchased'}`}>
                        {item.isPurchased ? '✅ Purchased' : '🛒 Not Purchased'}
                      </div>
                    </div>
                    
                    <div className="card-actions">
                      <button 
                        className={`btn ${item.isPurchased ? 'btn-secondary' : 'btn-success'}`}
                        onClick={() => togglePurchased(item.id, item.isPurchased)}
                      >
                        {item.isPurchased ? 'Mark as Not Purchased' : 'Mark as Purchased'}
                      </button>
                      
                      <button 
                        className="btn btn-danger"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                    
                    {item.link && (
                      <a 
                        href={item.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="product-link"
                      >
                        🔗 View Product
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <div className="container">
          <p>Wishlist Manager • Simple & Easy • No Login Required</p>
          <p className="note">Note: Data is stored in memory and resets when server restarts</p>
        </div>
      </footer>
    </div>
  );
}

export default App;