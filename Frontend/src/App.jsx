import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';

/**
 * App Component
 * Integrates global context providers (AuthProvider) and router configurations (BrowserRouter)
 * to wrap the entire application's route mappings.
 */
function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </AuthProvider>
    );
}   

export default App;
