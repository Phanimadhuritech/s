import API from './axiosInstance';

// Upvote a resource
export const upvoteResource = async (resourceId) => {
    try {
        const response = await API.post(`/resources/${resourceId}/upvote`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// Downvote a resource
export const downvoteResource = async (resourceId) => {
    try {
        const response = await API.post(`/resources/${resourceId}/downvote`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// Upvote a forum post
export const upvotePost = async (postId) => {
    try {
        const response = await API.post(`/forum/posts/${postId}/upvote`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// Downvote a forum post
export const downvotePost = async (postId) => {
    try {
        const response = await API.post(`/forum/posts/${postId}/downvote`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
