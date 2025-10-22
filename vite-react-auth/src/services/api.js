// src/services/api.js
import axios from 'axios';

// Configure axios to include credentials (cookies)
axios.defaults.withCredentials = true;
axios.defaults.xsrfCookieName = 'csrftoken';
axios.defaults.xsrfHeaderName = 'X-CSRFToken';

const API_BASE_URL = 'http://localhost:8000';

// Get CSRF token from cookie
function getCSRFToken() {
    const name = 'csrftoken';
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

// Add CSRF token to all mutating requests (POST, PUT, DELETE)
axios.interceptors.request.use(
    (config) => {
        const csrfToken = getCSRFToken();
        if (['post', 'put', 'delete'].includes(config.method.toLowerCase()) && csrfToken) {
            config.headers['X-CSRFToken'] = csrfToken;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const authAPI = {
    register: (userData) =>
        axios.post(`${API_BASE_URL}/api/register/`, userData),

    verify: (verifyData) =>
        axios.post(`${API_BASE_URL}/api/register/verify/`, verifyData),

    login: (credentials) =>
        axios.post(`${API_BASE_URL}/api/login/`, credentials),

    logout: () =>
        axios.post(`${API_BASE_URL}/api/logout/`),

    getMe: () =>
        axios.get(`${API_BASE_URL}/api/me/`)
};