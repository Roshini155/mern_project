import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/" className="navbar-brand">
                    Wishlist Manager
                </Link>
                
                <ul className="navbar-menu">
                    {isAuthenticated ? (
                        <>
                            <li>
                                <Link to="/" className="navbar-item">
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link to="/wishlist" className="navbar-item">
                                    My Wishlist
                                </Link>
                            </li>
                            <li>
                                <Link to="/add-item" className="navbar-item">
                                    Add Item
                                </Link>
                            </li>
                            <li>
                                <span className="navbar-item" style={{ color: '#ecf0f1' }}>
                                    Hello, {user?.name}
                                </span>
                            </li>
                            <li>
                                <button onClick={handleLogout} className="btn btn-danger">
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link to="/login" className="navbar-item">
                                    Login
                                </Link>
                            </li>
                            <li>
                                <Link to="/register" className="btn">
                                    Register
                                </Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;