import axios from 'axios';

// Get API URL from environment or default to localhost
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Create axios instance
const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// API functions
export const articlesAPI = {
    // Get all articles
    getAll: async () => {
        const response = await apiClient.get('/api/articles');
        return response.data;
    },

    // Get single article by ID
    getById: async (id) => {
        const response = await apiClient.get(`/api/articles/${id}`);
        return response.data;
    },

    // Manually generate a new article (for testing)
    generate: async () => {
        const response = await apiClient.post('/api/articles/generate');
        return response.data;
    },
};

export default apiClient;
