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
        <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6] px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-[#FFFFFF] border border-[#E6E4DF] rounded-2xl p-6 sm:p-8 shadow-md">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-[#1E293B]">
                        Reset Password
                    </h2>
                    <p className="mt-2 text-sm text-[#64748B] font-semibold">
                        Enter your account email and choose a new password
                    </p>
                </div>

                {validationError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm role-alert">
                        <strong>⚠️ Validation error:</strong> {validationError}
                    </div>
                )}

                {apiError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm role-alert">
                        <strong>❌ Error:</strong> {apiError}
                    </div>
                )}

                {successMessage && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm role-alert">
                        <strong>✅ Success:</strong> {successMessage}
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4 rounded-md shadow-sm">
                        <div>
                            <label htmlFor="reset-email" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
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
                                className="appearance-none relative block w-full px-3 py-3 border border-[#E6E4DF] rounded-lg bg-[#FAF9F6] text-[#1E2229] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="name@university.edu"
                            />
                        </div>

                        <div>
                            <label htmlFor="new-password" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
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
                                className="appearance-none relative block w-full px-3 py-3 border border-[#E6E4DF] rounded-lg bg-[#FAF9F6] text-[#1E2229] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="Min. 6 characters"
                            />
                        </div>

                        <div>
                            <label htmlFor="confirm-new-password" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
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
                                className="appearance-none relative block w-full px-3 py-3 border border-[#E6E4DF] rounded-lg bg-[#FAF9F6] text-[#1E2229] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="Re-enter new password"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-[#0F5A47] hover:bg-[#0A3E31] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0F5A47] disabled:opacity-50 transition-colors cursor-pointer shadow-md shadow-[#0F5A47]/10"
                        >
                            {loading ? 'Resetting Password...' : 'Reset Password'}
                        </button>
                    </div>
                </form>

                <div className="text-center pt-2">
                    <p className="text-xs sm:text-sm text-[#64748B]">
                        Remembered your password?{' '}
                        <Link to="/login" className="font-bold text-[#0F5A47] hover:text-[#0A3E31] transition-colors">
                            Sign in here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
