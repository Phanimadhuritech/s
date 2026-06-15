import API from './axiosInstance';

// Fetch all resources (optionally with filters)
export const getResources = async (filters = {}) => {
    try {
        const response = await API.get('/resources', { params: filters });
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// Upload a new resource
export const uploadResource = async (resourceData) => {
    try {
        // If resourceData contains files, it should be a FormData object
        // Axios will automatically set the correct Content-Type for FormData
        const response = await API.post('/resources', resourceData);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// Delete a resource by ID
export const deleteResource = async (resourceId) => {
    try {
        const response = await API.delete(`/resources/${resourceId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
