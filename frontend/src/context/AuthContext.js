import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(localStorage.getItem('token'));

    // API URL - make sure this is correct
    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

    // Set axios default headers
    axios.defaults.baseURL = API_URL;
    if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }

    const register = async (userData) => {
        try {
            console.log('Attempting registration with:', userData);
            console.log('API URL:', API_URL + '/auth/register');
            
            const response = await axios.post('/auth/register', userData);
            console.log('Registration response:', response.data);
            
            const { token, user } = response.data;
            
            localStorage.setItem('token', token);
            setToken(token);
            setUser(user);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            
            return { success: true };
        } catch (error) {
            console.error('Registration error details:', error);
            console.error('Error response:', error.response?.data);
            return {
                success: false,
                message: error.response?.data?.message || 'Registration failed - check console'
            };
        }
    };

    const login = async (userData) => {
        try {
            const response = await axios.post('/auth/login', userData);
            const { token, user } = response.data;
            
            localStorage.setItem('token', token);
            setToken(token);
            setUser(user);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        delete axios.defaults.headers.common['Authorization'];
    };

    const loadUser = async () => {
        if (token) {
            try {
                const response = await axios.get('/auth/me');
                setUser(response.data);
            } catch (error) {
                console.error('Load user error:', error);
                localStorage.removeItem('token');
                setToken(null);
                setUser(null);
                delete axios.defaults.headers.common['Authorization'];
            }
        }
        setLoading(false);
    };

    useEffect(() => {
        loadUser();
    }, [token]);

    const value = {
        user,
        loading,
        token,
        register,
        login,
        logout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};