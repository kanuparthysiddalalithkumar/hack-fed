import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Auth endpoints
export const authAPI = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData)
};

// User endpoints
export const userAPI = {
    getUsers: (params) => api.get('/users', { params }),
    getUser: (id) => api.get(`/users/${id}`)
};

// Item endpoints
export const itemAPI = {
    getItems: (params) => api.get('/items', { params }),
    createItem: (itemData) => api.post('/items', itemData),
    updateItem: (id, itemData) => api.put(`/items/${id}`, itemData),
    deleteItem: (id) => api.delete(`/items/${id}`)
};

// Request endpoints
export const requestAPI = {
    getRequests: (params) => api.get('/requests', { params }),
    createRequest: (requestData) => api.post('/requests', requestData),
    updateRequest: (id, requestData) => api.put(`/requests/${id}`, requestData)
};

// Drive endpoints
export const driveAPI = {
    getDrives: () => api.get('/drives'),
    createDrive: (driveData) => api.post('/drives', driveData),
    deleteDrive: (id) => api.delete(`/drives/${id}`)
};

// Success Story endpoints
export const storyAPI = {
    getStories: () => api.get('/stories')
};

export default api;
