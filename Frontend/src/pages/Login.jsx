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
        <div className="min-h-screen flex items-center justify-center bg-[#FAFAF8] px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-[#2D3748] border border-[#8CA88C] rounded-2xl p-6 sm:p-8 shadow-2xl">
                {/* Header Section */}
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold bg-gradient-to-r from-[#8CA88C] to-[#E6E6E6] bg-clip-text text-transparent">
                        Welcome Back
                    </h2>
                    <p className="mt-2 text-sm text-[#8CA88C]">
                        Sign in to access your StudyVault dashboard
                    </p>
                </div>

                {/* Error Alerts */}
                {validationError && (
                    <div className="bg-[#8CA88C]/40 border border-[#8CA88C]/80 text-[#E6E6E6] px-4 py-3 rounded-lg text-sm role-alert">
                        <strong>⚠️ Validation error:</strong> {validationError}
                    </div>
                )}

                {apiError && (
                    <div className="bg-[#2D3748]/40 border border-[#2D3748]/80 text-[#E6E6E6] px-4 py-3 rounded-lg text-sm role-alert">
                        <strong>❌ Error:</strong> {apiError}
                    </div>
                )}

                {/* Login Form */}
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4 rounded-md shadow-sm">
                        {/* Email Input */}
                        <div>
                            <label htmlFor="email-address" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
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
                                className="appearance-none relative block w-full px-3 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="name@university.edu"
                            />
                        </div>

                        {/* Password Input */}
                        <div>
                            <label htmlFor="password" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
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
                                className="appearance-none relative block w-full px-3 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="••••••••"
                            />
                            <Link to="/forgot-password" className="mt-2 inline-block text-xs font-semibold text-[#8CA88C] hover:text-[#E6E6E6] transition-colors">
                                Forgot password?
                            </Link>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-[#FAFAF8] bg-[#8CA88C] hover:bg-[#2D3748] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8CA88C] disabled:opacity-50 transition-colors cursor-pointer shadow-lg shadow-[#FAFAF8]/20"
                        >
                            {loading ? (
                                <span className="flex items-center space-x-2">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-[#FAFAF8]" fill="none" viewBox="0 0 24 24">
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
                    <p className="text-xs sm:text-sm text-[#8CA88C]">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-semibold text-[#8CA88C] hover:text-[#E6E6E6] transition-colors">
                            Register here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;

