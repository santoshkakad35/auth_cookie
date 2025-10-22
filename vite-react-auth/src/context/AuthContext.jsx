// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is logged in on app start
        const token = localStorage.getItem('authToken');
        if (token) {
            checkAuthStatus();
        } else {
            setLoading(false);
        }
    }, []);

    const checkAuthStatus = async () => {
        try {
            const response = await authAPI.getMe();
            setUser(response.data);
            // Store token in localStorage for persistence
            localStorage.setItem('authToken', 'session-active'); // You can store actual token if using JWT later
        } catch (error) {
            logout();
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            await authAPI.login({ email, password });
            await checkAuthStatus();
            // Store login timestamp
            localStorage.setItem('loginTime', new Date().toISOString());
            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Login failed'
            };
        }
    };

    const register = async (userData) => {
        try {
            await authAPI.register(userData);
            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Registration failed'
            };
        }
    };

    const verify = async (email, otp_code) => {
        try {
            await authAPI.verify({ email, otp_code });
            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Verification failed'
            };
        }
    };

    const logout = async () => {
        try {
            await authAPI.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            // Clear all stored data
            localStorage.removeItem('authToken');
            localStorage.removeItem('loginTime');
            setUser(null);
        }
    };

    // Check if user should be automatically logged out
    const checkAutoLogout = () => {
        const loginTime = localStorage.getItem('loginTime');
        if (loginTime) {
            const loginDate = new Date(loginTime);
            const currentDate = new Date();
            const diffInHours = (currentDate - loginDate) / (1000 * 60 * 60);

            // Auto logout after 24 hours (adjust as needed)
            if (diffInHours > 24) {
                logout();
            }
        }
    };

    // Check auto logout on app start
    useEffect(() => {
        checkAutoLogout();
    }, []);

    const value = {
        user,
        loading,
        login,
        register,
        verify,
        logout,
        checkAuthStatus
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};