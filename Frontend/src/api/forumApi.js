import API from './axiosInstance';

// Fetch all forum posts
export const getPosts = async () => {
    try {
        const response = await API.get('/forum/posts');
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// Fetch a single post by ID including its replies
export const getPostById = async (postId) => {
    try {
        const response = await API.get(`/forum/posts/${postId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// Create a new forum post
export const createPost = async (postData) => {
    try {
        const response = await API.post('/forum/posts', postData);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// Add a reply to an existing post
export const addReply = async (postId, replyData) => {
    try {
        const response = await API.post(`/forum/posts/${postId}/replies`, replyData);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
