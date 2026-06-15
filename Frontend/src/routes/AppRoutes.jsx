import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';

// Import all page components (Note: matches local filenames in src/pages)
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';
import Dashboard from '../pages/Dashboard';
import UploadResource from '../pages/UploadResource';
import Resources from '../pages/Resources';
import Forum from '../pages/Forum';
import WhiteboardPage from '../pages/WhiteboardPage';
import Profile from '../pages/Profile';
import NotFound from '../pages/NotFound';

/**
 * AppRoutes Component
 * Defines all public, protected, and fallback routes for the application.
 */
const AppRoutes = () => {
    return (
        <Routes>
            {/* ========================================================================= */}
            {/* PUBLIC ROUTES                                                             */}
            {/* ========================================================================= */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* ========================================================================= */}
            {/* PROTECTED ROUTES (Requires user to be logged in)                          */}
            {/* ========================================================================= */}
            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/upload-resource" element={<UploadResource />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/forum" element={<Forum />} />
                <Route path="/whiteboard" element={<WhiteboardPage />} />
                <Route path="/profile" element={<Profile />} />
            </Route>

            {/* ========================================================================= */}
            {/* FALLBACK / NOT FOUND ROUTES                                               */}
            {/* ========================================================================= */}
            <Route path="/404" element={<NotFound />} />
            {/* Any unmatched path will be redirected to the /404 page */}
            <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
    );
};

export default AppRoutes;
