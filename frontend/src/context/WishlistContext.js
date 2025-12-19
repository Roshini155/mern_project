import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const { isAuthenticated } = useAuth();

    const fetchWishlistItems = async () => {
        if (!isAuthenticated) return;
        
        setLoading(true);
        try {
            const response = await axios.get(`${process.env.REACT_APP_API_URL}/wishlist`);
            setWishlistItems(response.data);
        } catch (error) {
            console.error('Error fetching wishlist items:', error);
        } finally {
            setLoading(false);
        }
    };

    const addWishlistItem = async (itemData) => {
        try {
            const response = await axios.post(`${process.env.REACT_APP_API_URL}/wishlist`, itemData);
            setWishlistItems([response.data, ...wishlistItems]);
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to add item'
            };
        }
    };

    const updateWishlistItem = async (id, itemData) => {
        try {
            const response = await axios.put(`${process.env.REACT_APP_API_URL}/wishlist/${id}`, itemData);
            setWishlistItems(wishlistItems.map(item => 
                item._id === id ? response.data : item
            ));
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to update item'
            };
        }
    };

    const deleteWishlistItem = async (id) => {
        try {
            await axios.delete(`${process.env.REACT_APP_API_URL}/wishlist/${id}`);
            setWishlistItems(wishlistItems.filter(item => item._id !== id));
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to delete item'
            };
        }
    };

    const getStats = () => {
        const total = wishlistItems.length;
        const purchased = wishlistItems.filter(item => item.isPurchased).length;
        const totalValue = wishlistItems.reduce((sum, item) => sum + (item.price || 0), 0);
        const highPriority = wishlistItems.filter(item => item.priority === 'high').length;

        return {
            total,
            purchased,
            remaining: total - purchased,
            totalValue: totalValue.toFixed(2),
            highPriority
        };
    };

    const value = {
        wishlistItems,
        loading,
        fetchWishlistItems,
        addWishlistItem,
        updateWishlistItem,
        deleteWishlistItem,
        getStats
    };

    return (
        <WishlistContext.Provider value={value}>
            {children}
        </WishlistContext.Provider>
    );
};