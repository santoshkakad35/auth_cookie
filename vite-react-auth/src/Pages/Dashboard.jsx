// src/pages/Dashboard.js
import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/components.css';

const Dashboard = () => {
    const { user } = useAuth();

    useEffect(() => {
        // Update login time when accessing dashboard
        localStorage.setItem('loginTime', new Date().toISOString());
    }, []);

    const getLoginDuration = () => {
        const loginTime = localStorage.getItem('loginTime');
        if (loginTime) {
            const loginDate = new Date(loginTime);
            const currentDate = new Date();
            const diffInMinutes = Math.floor((currentDate - loginDate) / (1000 * 60));

            if (diffInMinutes < 60) {
                return `${diffInMinutes} minutes ago`;
            } else {
                const hours = Math.floor(diffInMinutes / 60);
                return `${hours} hour${hours > 1 ? 's' : ''} ago`;
            }
        }
        return 'Recently';
    };

    return (
        <div className="page-container">
            <div className="dashboard">
                <h1>Welcome to Dashboard</h1>
                <div className="user-info">
                    <h2>Hello, {user?.username}! 👋</h2>
                    <div className="user-details">
                        <p><strong>Email:</strong> {user?.email}</p>
                        <p><strong>Status:</strong>
                            <span className={`status ${user?.is_verified ? 'verified' : 'not-verified'}`}>
                                {user?.is_verified ? ' Verified ✅' : ' Not Verified ❌'}
                            </span>
                        </p>
                        <p><strong>Last Login:</strong> {getLoginDuration()}</p>
                    </div>
                </div>

                <div className="dashboard-features">
                    <div className="feature-card">
                        <h3>📊 Profile Management</h3>
                        <p>Manage your account settings and preferences</p>
                    </div>
                    <div className="feature-card">
                        <h3>🔒 Security</h3>
                        <p>Update your password and security settings</p>
                    </div>
                    <div className="feature-card">
                        <h3>📈 Activity</h3>
                        <p>View your recent activity and sessions</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;