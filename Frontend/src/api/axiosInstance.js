import axios from 'axios';

// Create an Axios instance with a base URL
// The base URL can be configured via environment variables for different environments
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Request interceptor to automatically attach the JWT token to headers
API.interceptors.request.use(
    (config) => {
        // Retrieve the token from localStorage
        const token = localStorage.getItem('token');

        // If a token exists, attach it to the Authorization header
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Don't set Content-Type for FormData - let axios/browser handle it
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type'];
        }

        return config;
    },
    (error) => {
        // Handle request errors here
        return Promise.reject(error);
    }
);

// Response interceptor for centralized error handling
API.interceptors.response.use(
    (response) => {
        // Return the response if it's successful
        return response;
    },
    (error) => {
        // Handle global API errors (e.g., unauthorized, server errors)
        if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
            if (error.response.status === 401) {
                // Handle Unauthorized errors
                console.error("Unauthorized access - perhaps the token is invalid or expired.");
                // Note: You can optionally clear local storage and redirect to login here
            }
        } else if (error.request) {
            // The request was made but no response was received
            console.error("No response received from the server.");
        } else {
            // Something happened in setting up the request that triggered an Error
            console.error("Error setting up the request:", error.message);
        }

        return Promise.reject(error);
    }
);

export default API;
