import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute Component
 * Wraps routes that require authentication.
 * - Shows a loading indicator while the auth status is being resolved (e.g., fetching user profile on refresh).
 * - Redirects unauthorized users to the login page.
 * - Renders nested child routes via <Outlet /> when the user is logged in.
 */
const ProtectedRoute = () => {
    const { user, loading } = useAuth();

    // While checking if a valid token exists and fetching the user profile,
    // render a loading state to prevent flickering or unwanted redirects.
    if (loading) {
        return (
            <div style={styles.loadingContainer}>
                <div style={styles.spinner}></div>
                <p style={styles.loadingText}>Verifying session, please wait...</p>
            </div>
        );
    }

    // Redirect to the login page if not authenticated, keeping search query or redirect info if needed
    return user ? <Outlet /> : <Navigate to="/login" replace />;
};

// Simple, modern embedded CSS styles for the loading state to keep it clean and framework-independent
const styles = {
    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        width: '100%',
        backgroundColor: '#2D3748', // Dark mode background
        color: '#F5F7FA',
        fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
    },
    spinner: {
        width: '50px',
        height: '50px',
        border: '5px solid #8CA88C',
        borderTop: '5px solid #8CA88C',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: '20px',
    },
    loadingText: {
        fontSize: '1.1rem',
        fontWeight: '500',
        color: '#E6E6E6',
    }
};

// Add raw keyframe animation for the spinner to the document head dynamically
if (typeof document !== 'undefined') {
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerText = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(styleSheet);
}

export default ProtectedRoute;

