import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Login Component
 * Full login page featuring client-side form validation,
 * loading triggers, backend error rendering, and responsive premium design.
 */
const Login = () => {
    const { login, user, loading: authLoading } = useAuth();
    const navigate = useNavigate();

    // Form states
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [validationError, setValidationError] = useState('');
    const [apiError, setApiError] = useState('');

    // If already logged in, redirect to dashboard automatically
    useEffect(() => {
        if (user && !authLoading) {
            navigate('/dashboard');
        }
    }, [user, authLoading, navigate]);

    const validateForm = () => {
        setValidationError('');
        setApiError('');

        if (!email.trim()) {
            setValidationError('Email is required.');
            return false;
        }

        // Simple regex check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setValidationError('Please enter a valid email address.');
            return false;
        }

        if (!password) {
            setValidationError('Password is required.');
            return false;
        }

        if (password.length < 6) {
            setValidationError('Password must be at least 6 characters.');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);
        try {
            await login({ email: email.trim(), password });
            navigate('/dashboard');
        } catch (err) {
            console.error('Login error:', err);
            setApiError(
                typeof err === 'string'
                    ? err
                    : err.message || err.error || 'Invalid email or password. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6] px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-[#FFFFFF] border border-[#E6E4DF] rounded-2xl p-6 sm:p-8 shadow-md">
                {/* Header Section */}
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-[#1E293B]">
                        Welcome Back
                    </h2>
                    <p className="mt-2 text-sm text-[#64748B] font-semibold">
                        Sign in to access your StudyVault dashboard
                    </p>
                </div>

                {/* Error Alerts */}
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

                {/* Login Form */}
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4 rounded-md shadow-sm">
                        {/* Email Input */}
                        <div>
                            <label htmlFor="email-address" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                                Email Address
                            </label>
                            <input
                                id="email-address"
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

                        {/* Password Input */}
                        <div>
                            <label htmlFor="password" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={loading}
                                className="appearance-none relative block w-full px-3 py-3 border border-[#E6E4DF] rounded-lg bg-[#FAF9F6] text-[#1E2229] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="••••••••"
                            />
                            <Link to="/forgot-password" className="mt-2 inline-block text-xs font-bold text-[#0F5A47] hover:text-[#0A3E31] transition-colors">
                                Forgot password?
                            </Link>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-[#0F5A47] hover:bg-[#0A3E31] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0F5A47] disabled:opacity-50 transition-colors cursor-pointer shadow-md shadow-[#0F5A47]/10"
                        >
                            {loading ? (
                                <span className="flex items-center space-x-2">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    <span>Signing In...</span>
                                </span>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </div>
                </form>

                {/* Footer Switcher */}
                <div className="text-center pt-2">
                    <p className="text-xs sm:text-sm text-[#64748B]">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-bold text-[#0F5A47] hover:text-[#0A3E31] transition-colors">
                            Register here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
