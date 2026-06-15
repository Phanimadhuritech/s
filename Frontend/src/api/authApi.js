import API from './axiosInstance';

// Register a new user
const extractApiError = (error) => {
    if (!error) return 'Unknown error';
    if (typeof error === 'string') return error;
    if (error.response?.data?.message) return error.response.data.message;
    if (error.response?.data) return error.response.data;
    return error.message || 'Unknown error';
};

export const registerUser = async (userData) => {
    try {
        const response = await API.post('/auth/register', userData);
        return response.data;
    } catch (error) {
        throw new Error(extractApiError(error), { cause: error });
    }
};

// Login a user
export const loginUser = async (credentials) => {
    try {
        const response = await API.post('/auth/login', credentials);
        return response.data;
    } catch (error) {
        throw new Error(extractApiError(error), { cause: error });
    }
};

// Reset password for an existing user
export const forgotPassword = async (resetData) => {
    try {
        const response = await API.post('/auth/forgot-password', resetData);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// Fetch current logged-in user profile
export const getUserProfile = async () => {
    try {
        const response = await API.get('/auth/profile');
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
