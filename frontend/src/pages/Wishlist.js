import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { FiEdit, FiTrash2, FiExternalLink } from 'react-icons/fi';

const Wishlist = () => {
    const { wishlistItems, loading, fetchWishlistItems, deleteWishlistItem } = useWishlist();
    const [filter, setFilter] = useState('all');
    
    useEffect(() => {
        fetchWishlistItems();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            await deleteWishlistItem(id);
        }
    };

    const filteredItems = wishlistItems.filter(item => {
        if (filter === 'purchased') return item.isPurchased;
        if (filter === 'unpurchased') return !item.isPurchased;
        return true;
    });

    if (loading) {
        return <div className="spinner"></div>;
    }

    return (
        <div className="wishlist-page">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1>My Wishlist</h1>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <select 
                        value={filter} 
                        onChange={(e) => setFilter(e.target.value)}
                        className="form-group select"
                        style={{ padding: '10px', borderRadius: '5px' }}
                    >
                        <option value="all">All Items</option>
                        <option value="purchased">Purchased</option>
                        <option value="unpurchased">Unpurchased</option>
                    </select>
                    <Link to="/add-item" className="btn">
                        Add New Item
                    </Link>
                </div>
            </div>

            {filteredItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                    <h3>No items found</h3>
                    <p>Try changing your filter or add new items to your wishlist</p>
                    <Link to="/add-item" className="btn" style={{ marginTop: '20px' }}>
                        Add New Item
                    </Link>
                </div>
            ) : (
                <div className="wishlist-grid">
                    {filteredItems.map(item => (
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
                                
                                {item.category && (
                                    <p style={{ marginBottom: '10px' }}>
                                        <strong>Category:</strong> {item.category}
                                    </p>
                                )}
                                
                                {item.link && (
                                    <p style={{ marginBottom: '15px' }}>
                                        <a 
                                            href={item.link} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                                        >
                                            <FiExternalLink /> View Product
                                        </a>
                                    </p>
                                )}
                                
                                <div style={{ 
                                    display: 'flex', 
                                    justifyContent: 'space-between', 
                                    alignItems: 'center',
                                    marginBottom: '15px'
                                }}>
                                    <span style={{
                                        padding: '5px 10px',
                                        borderRadius: '20px',
                                        backgroundColor: item.isPurchased ? '#2ecc71' : '#e74c3c',
                                        color: 'white',
                                        fontSize: '12px',
                                        fontWeight: 'bold'
                                    }}>
                                        {item.isPurchased ? 'Purchased' : 'Not Purchased'}
                                    </span>
                                </div>
                                
                                <div className="wishlist-actions">
                                    <Link to={`/edit-item/${item._id}`} className="btn" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        <FiEdit /> Edit
                                    </Link>
                                    <button 
                                        onClick={() => handleDelete(item._id)} 
                                        className="btn btn-danger"
                                        style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        <FiTrash2 /> Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Wishlist;