import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';

const EditItem = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        priority: 'medium',
        category: '',
        link: '',
        imageUrl: '',
        isPurchased: false
    });
    
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const { wishlistItems, updateWishlistItem } = useWishlist();
    const navigate = useNavigate();

    useEffect(() => {
        const item = wishlistItems.find(item => item._id === id);
        if (item) {
            setFormData({
                title: item.title || '',
                description: item.description || '',
                price: item.price || '',
                priority: item.priority || 'medium',
                category: item.category || '',
                link: item.link || '',
                imageUrl: item.imageUrl || '',
                isPurchased: item.isPurchased || false
            });
            setLoading(false);
        } else {
            // If item not found in context, fetch it
            setLoading(false);
        }
    }, [id, wishlistItems]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        
        const result = await updateWishlistItem(id, {
            ...formData,
            price: parseFloat(formData.price) || 0
        });
        
        if (result.success) {
            setMessage('Item updated successfully!');
            setTimeout(() => {
                navigate('/wishlist');
            }, 1500);
        } else {
            setMessage(result.message);
        }
    };

    if (loading) {
        return <div className="spinner"></div>;
    }

    return (
        <div className="form-page">
            <h1>Edit Wishlist Item</h1>
            
            {message && (
                <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-error'}`}>
                    {message}
                </div>
            )}
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Title *</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                    />
                </div>
                
                <div className="form-group">
                    <label>Price ($)</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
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
                
                <div className="form-group">
                    <label>Product Link</label>
                    <input
                        type="url"
                        name="link"
                        value={formData.link}
                        onChange={handleChange}
                        placeholder="https://example.com/product"
                    />
                </div>
                
                <div className="form-group">
                    <label>Image URL</label>
                    <input
                        type="url"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleChange}
                        placeholder="https://example.com/image.jpg"
                    />
                </div>
                
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input
                        type="checkbox"
                        name="isPurchased"
                        checked={formData.isPurchased}
                        onChange={handleChange}
                        id="isPurchased"
                    />
                    <label htmlFor="isPurchased" style={{ margin: 0 }}>
                        Mark as purchased
                    </label>
                </div>
                
                <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
                    <button type="submit" className="btn">
                        Update Item
                    </button>
                    <button 
                        type="button" 
                        className="btn btn-danger"
                        onClick={() => navigate('/wishlist')}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditItem;