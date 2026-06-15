/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser, getUserProfile } from '../api/authApi';

// Create the AuthContext
export const AuthContext = createContext(null);

// Create a Provider Component
export const AuthProvider = ({ children }) => {
    // State to store the logged-in user details
    const [user, setUser] = useState(null);
    // State to store the JWT token, initialized from localStorage if available
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    // Loading state to prevent rendering protected routes before checking auth status on refresh
    const [loading, setLoading] = useState(true);

    const normalizeAuthResponse = (data) => {
        const { token, user, ...userData } = data;
        const authUser = user || (userData && userData.email ? userData : null);

        return {
            token,
            user: authUser
        };
    };

    // Effect to persist authentication and restore session after a page refresh
    useEffect(() => {
        const verifyUser = async () => {
            const storedToken = localStorage.getItem('token');
            if (storedToken) {
                try {
                    // Axios interceptor automatically attaches the stored token
                    const userProfile = await getUserProfile();
                    setUser(userProfile);
                    setToken(storedToken);
                } catch (error) {
                    console.error("Session expired or invalid token:", error);
                    // Clear invalid token from state and storage
                    setToken(null);
                    setUser(null);
                    localStorage.removeItem('token');
                }
            }
            setLoading(false); // Finished checking auth status
        };

        verifyUser();
    }, []);

    // Login function
    const login = async (credentials) => {
        try {
            const data = await loginUser(credentials);
            const auth = normalizeAuthResponse(data);
            setToken(auth.token);
            setUser(auth.user);
            localStorage.setItem('token', auth.token);
            return data;
        } catch (error) {
            const message = error?.message || error?.error || 'Failed to login';
            throw new Error(message, { cause: error });
        }
    };

    // Register function
    const register = async (userData) => {
        try {
            const data = await registerUser(userData);
            const auth = normalizeAuthResponse(data);
            setToken(auth.token);
            setUser(auth.user);
            localStorage.setItem('token', auth.token);
            return data;
        } catch (error) {
            const message = error?.message || error?.error || 'Failed to register';
            throw new Error(message, { cause: error });
        }
    };

    // Logout function
    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook to consume the AuthContext easily in components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
