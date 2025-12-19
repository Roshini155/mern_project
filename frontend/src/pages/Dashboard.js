import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

const Dashboard = () => {
    const { user } = useAuth();
    const { wishlistItems, loading, fetchWishlistItems, getStats } = useWishlist();
    
    useEffect(() => {
        fetchWishlistItems();
    }, []);

    if (loading) {
        return <div className="spinner"></div>;
    }

    const stats = getStats();
    const recentItems = wishlistItems.slice(0, 3);

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Welcome back, {user?.name}!</h1>
                <p>Here's your wishlist overview</p>
            </div>

            <div className="stats">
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

            <div className="recent-items">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2>Recent Items</h2>
                    <Link to="/add-item" className="btn">Add New Item</Link>
                </div>

                {recentItems.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px' }}>
                        <h3>No items in your wishlist yet</h3>
                        <p>Start by adding your first wishlist item!</p>
                        <Link to="/add-item" className="btn" style={{ marginTop: '20px' }}>
                            Add Your First Item
                        </Link>
                    </div>
                ) : (
                    <div className="wishlist-grid">
                        {recentItems.map(item => (
                            <div key={item._id} className="wishlist-card">
                                {item.imageUrl && (
                                    <img src={item.imageUrl} alt={item.title} className="wishlist-image" />
                                )}
                                <div className="wishlist-content">
                                    <h3 className="wishlist-title">{item.title}</h3>
                                    <p className="wishlist-description">{item.description}</p>
                                    <div className="wishlist-meta">
                                        <span className="wishlist-price">${item.price || '0.00'}</span>
                                        <span className={`wishlist-priority priority-${item.priority}`}>
                                            {item.priority}
                                        </span>
                                    </div>
                                    <div className="wishlist-actions">
                                        <Link to={`/edit-item/${item._id}`} className="btn">
                                            Edit
                                        </Link>
                                        <Link to="/wishlist" className="btn btn-success">
                                            View All
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;