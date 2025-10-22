import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/components.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to AuthApp</h1>
          <p className="hero-subtitle">
            Secure, reliable authentication system built with Django and React
          </p>
          
          {user ? (
            <div className="hero-actions">
              <Link to="/dashboard" className="cta-btn primary">
                Go to Dashboard
              </Link>
            </div>
          ) : (
            <div className="hero-actions">
              <Link to="/register" className="cta-btn primary">
                Get Started
              </Link>
              <Link to="/login" className="cta-btn secondary">
                Sign In
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="features-section">
        <h2>Why Choose Our Auth System?</h2>
        <div className="features-grid">
          <div className="feature-item">
            <h3>🔐 Secure</h3>
            <p>Cookie-based authentication with CSRF protection</p>
          </div>
          <div className="feature-item">
            <h3>📧 Verified</h3>
            <p>Email verification with OTP codes for enhanced security</p>
          </div>
          <div className="feature-item">
            <h3>⚡ Fast</h3>
            <p>Lightweight and optimized for performance</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;