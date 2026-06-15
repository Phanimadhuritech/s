import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { forgotPassword } from '../api/authApi';

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [validationError, setValidationError] = useState('');
    const [apiError, setApiError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const validateForm = () => {
        setValidationError('');
        setApiError('');
        setSuccessMessage('');

        if (!email.trim()) {
            setValidationError('Email is required.');
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            setValidationError('Please enter a valid email address.');
            return false;
        }

        if (!newPassword) {
            setValidationError('New password is required.');
            return false;
        }

        if (newPassword.length < 6) {
            setValidationError('New password must be at least 6 characters.');
            return false;
        }

        if (newPassword !== confirmPassword) {
            setValidationError('Passwords do not match.');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);
        try {
            const response = await forgotPassword({
                email: email.trim(),
                newPassword
            });
            setSuccessMessage(response.message || 'Password reset successful. You can now sign in.');
            setTimeout(() => navigate('/login'), 1500);
        } catch (err) {
            console.error('Forgot password error:', err);
            setApiError(err.message || err.error || 'Unable to reset password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAFAF8] px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-[#2D3748] border border-[#8CA88C] rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold bg-gradient-to-r from-[#8CA88C] to-[#E6E6E6] bg-clip-text text-transparent">
                        Reset Password
                    </h2>
                    <p className="mt-2 text-sm text-[#8CA88C]">
                        Enter your account email and choose a new password
                    </p>
                </div>

                {validationError && (
                    <div className="bg-[#8CA88C]/40 border border-[#8CA88C]/80 text-[#E6E6E6] px-4 py-3 rounded-lg text-sm role-alert">
                        <strong>Validation error:</strong> {validationError}
                    </div>
                )}

                {apiError && (
                    <div className="bg-[#2D3748]/40 border border-[#2D3748]/80 text-[#E6E6E6] px-4 py-3 rounded-lg text-sm role-alert">
                        <strong>Error:</strong> {apiError}
                    </div>
                )}

                {successMessage && (
                    <div className="bg-[#8CA88C]/40 border border-[#8CA88C]/80 text-[#E6E6E6] px-4 py-3 rounded-lg text-sm role-alert">
                        <strong>Success:</strong> {successMessage}
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4 rounded-md shadow-sm">
                        <div>
                            <label htmlFor="reset-email" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                Email Address
                            </label>
                            <input
                                id="reset-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                                className="appearance-none relative block w-full px-3 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#2D3748] placeholder-[#8CA88C] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="name@university.edu"
                            />
                        </div>

                        <div>
                            <label htmlFor="new-password" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                New Password
                            </label>
                            <input
                                id="new-password"
                                name="newPassword"
                                type="password"
                                autoComplete="new-password"
                                required
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                disabled={loading}
                                className="appearance-none relative block w-full px-3 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#2D3748] placeholder-[#8CA88C] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="Min. 6 characters"
                            />
                        </div>

                        <div>
                            <label htmlFor="confirm-new-password" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                Confirm New Password
                            </label>
                            <input
                                id="confirm-new-password"
                                name="confirmPassword"
                                type="password"
                                autoComplete="new-password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                disabled={loading}
                                className="appearance-none relative block w-full px-3 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#2D3748] placeholder-[#8CA88C] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="Re-enter new password"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-[#FAFAF8] bg-[#8CA88C] hover:bg-[#2D3748] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8CA88C] disabled:opacity-50 transition-colors cursor-pointer shadow-lg shadow-[#FAFAF8]/20"
                        >
                            {loading ? 'Resetting Password...' : 'Reset Password'}
                        </button>
                    </div>
                </form>

                <div className="text-center pt-2">
                    <p className="text-xs sm:text-sm text-[#8CA88C]">
                        Remembered your password?{' '}
                        <Link to="/login" className="font-semibold text-[#8CA88C] hover:text-[#E6E6E6] transition-colors">
                            Sign in here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;

