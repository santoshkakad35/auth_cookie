// src/components/Common/AutoLogoutCheck.js
import React, { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const AutoLogoutCheck = () => {
  const { logout } = useAuth();

  useEffect(() => {
    const checkAutoLogout = () => {
      const loginTime = localStorage.getItem('loginTime');
      if (loginTime) {
        const loginDate = new Date(loginTime);
        const currentDate = new Date();
        const diffInHours = (currentDate - loginDate) / (1000 * 60 * 60);
        
        // Auto logout after 24 hours
        if (diffInHours > 24) {
          logout();
        }
      }
    };

    // Check every minute
    const interval = setInterval(checkAutoLogout, 60000);
    
    return () => clearInterval(interval);
  }, [logout]);

  return null;
};

export default AutoLogoutCheck;