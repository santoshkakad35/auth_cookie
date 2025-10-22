// src/components/Layout/Navbar.js
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/components.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const isActiveRoute = (path) => {
        return location.pathname === path;
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">
                    <Link to="/" className="logo-link">
                        <h2>AuthApp</h2>
                    </Link>
                </div>

                <div className="nav-menu">
                    {/* Always show these links */}
                    <Link
                        to="/"
                        className={`nav-link ${isActiveRoute('/') ? 'active' : ''}`}
                    >
                        Home
                    </Link>
                    <Link
                        to="/about"
                        className={`nav-link ${isActiveRoute('/about') ? 'active' : ''}`}
                    >
                        About
                    </Link>
                    <Link
                        to="/contact"
                        className={`nav-link ${isActiveRoute('/contact') ? 'active' : ''}`}
                    >
                        Contact
                    </Link>

                    {/* User-specific menu */}
                    {user ? (
                        <div className="nav-user-menu">
                            <span className="user-welcome">
                                Welcome, <strong>{user.username}</strong>
                            </span>
                            <button onClick={handleLogout} className="logout-btn">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="nav-auth">
                            <Link
                                to="/login"
                                className={`nav-link login-btn ${isActiveRoute('/login') ? 'active' : ''}`}
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className={`nav-link register-btn ${isActiveRoute('/register') ? 'active' : ''}`}
                            >
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;