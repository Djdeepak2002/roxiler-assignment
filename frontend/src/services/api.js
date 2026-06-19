import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests
apiClient.interceptors.request.use(
    config => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

// Auth API calls
export const authAPI = {
    register: (data) => apiClient.post('/auth/register', data),
    login: (data) => apiClient.post('/auth/login', data),
    changePassword: (data) => apiClient.put('/auth/change-password', data)
};

// Admin API calls
export const adminAPI = {
    getDashboard: () => apiClient.get('/admin/dashboard'),
    addStore: (data) => apiClient.post('/admin/stores', data),
    getStores: (params) => apiClient.get('/admin/stores', { params }),
    addUser: (data) => apiClient.post('/admin/users', data),
    getUsers: (params) => apiClient.get('/admin/users', { params }),
    getUserDetails: (userId) => apiClient.get(`/admin/users/${userId}`)
};

// User API calls
export const userAPI = {
    getStores: (params) => apiClient.get('/user/stores', { params }),
    submitRating: (data) => apiClient.post('/user/ratings', data),
    getUserRatings: () => apiClient.get('/user/ratings')
};

// Store Owner API calls
export const storeOwnerAPI = {
    getDashboard: () => apiClient.get('/store-owner/dashboard')
};

export default apiClient;
