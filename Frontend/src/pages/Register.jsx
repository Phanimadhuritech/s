import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Register Component
 * Full user registration page featuring form validation (name, email format, password matching, min-length),
 * loading feedback, backend error display, and premium styled forms.
 */
const Register = () => {
    const { register, user, loading: authLoading } = useAuth();
    const navigate = useNavigate();

    // Form states
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // UI feedback states
    const [loading, setLoading] = useState(false);
    const [validationError, setValidationError] = useState('');
    const [apiError, setApiError] = useState('');

    // Redirect automatically if user is authenticated
    useEffect(() => {
        if (user && !authLoading) {
            navigate('/dashboard');
        }
    }, [user, authLoading, navigate]);

    const validateForm = () => {
        setValidationError('');
        setApiError('');

        if (!name.trim()) {
            setValidationError('Full Name is required.');
            return false;
        }

        if (!email.trim()) {
            setValidationError('Email address is required.');
            return false;
        }

        // Email regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            setValidationError('Please enter a valid email address.');
            return false;
        }

        if (!password) {
            setValidationError('Password is required.');
            return false;
        }

        if (password.length < 6) {
            setValidationError('Password must be at least 6 characters long.');
            return false;
        }

        if (password !== confirmPassword) {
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
            await register({
                name: name.trim(),
                email: email.trim(),
                password
            });
            navigate('/dashboard');
        } catch (err) {
            console.error('Registration error:', err);
            setApiError(
                typeof err === 'string'
                    ? err
                    : err.message || err.error || 'Failed to register account. Email might already exist.'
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
                        Create Account
                    </h2>
                    <p className="mt-2 text-sm text-[#8CA88C]">
                        Join StudyVault to collaborate and share study materials
                    </p>
                </div>

                {/* Validation and API Alerts */}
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

                {/* Registration Form */}
                <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
                    <div className="space-y-4 rounded-md shadow-sm">
                        {/* Name Input */}
                        <div>
                            <label htmlFor="full-name" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                Full Name
                            </label>
                            <input
                                id="full-name"
                                name="name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={loading}
                                className="appearance-none relative block w-full px-3 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="John Doe"
                            />
                        </div>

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
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={loading}
                                className="appearance-none relative block w-full px-3 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="Min. 6 characters"
                            />
                        </div>

                        {/* Confirm Password Input */}
                        <div>
                            <label htmlFor="confirm-password" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                Confirm Password
                            </label>
                            <input
                                id="confirm-password"
                                name="confirmPassword"
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                disabled={loading}
                                className="appearance-none relative block w-full px-3 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] focus:z-10 sm:text-sm disabled:opacity-50 transition-colors"
                                placeholder="Re-enter password"
                            />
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
                                    <span>Creating Account...</span>
                                </span>
                            ) : (
                                'Register'
                            )}
                        </button>
                    </div>
                </form>

                {/* Footer Switcher */}
                <div className="text-center pt-2">
                    <p className="text-xs sm:text-sm text-[#8CA88C]">
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold text-[#8CA88C] hover:text-[#E6E6E6] transition-colors">
                            Sign in here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;

