import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Navbar Component
 * Transparent overlay version so the background image stretches all the way up.
 */
const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setIsOpen(false);
        navigate('/login');
    };

    const getLinkClass = ({ isActive }) =>
        `px-3 py-2 rounded-md text-sm font-bold transition-colors duration-200 ${isActive
            ? 'bg-amber-500/10 ring-1 ring-amber-500/30 bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 bg-clip-text text-transparent shadow-sm'
            : 'text-darkblue-100 hover:text-darkblue hover:bg-blue-600/10'
        }`;

    return (
        // Changed bg-white/70 to bg-transparent and removed border/shadow
        <nav className="bg-transparent absolute top-0 left-0 w-full z-50 transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Brand/Logo Text */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <span className="text-xl font-extrabold text-[#4A5568]">
                                StudyVault
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center space-x-4">
                        <NavLink to="/" className={getLinkClass}>
                            Home
                        </NavLink>

                        {user && (
                            <>
                                <NavLink to="/dashboard" className={getLinkClass}>
                                    Dashboard
                                </NavLink>
                                <NavLink to="/resources" className={getLinkClass}>
                                    Resources
                                </NavLink>
                                <NavLink to="/upload-resource" className={getLinkClass}>
                                    Upload
                                </NavLink>
                                <NavLink to="/forum" className={getLinkClass}>
                                    Forum
                                </NavLink>
                                <NavLink to="/whiteboard" className={getLinkClass}>
                                    Whiteboard
                                </NavLink>
                            </>
                        )}
                    </div>

                    {/* Auth Actions */}
                    <div className="hidden md:flex items-center space-x-4">
                        {user ? (
                            <div className="flex items-center space-x-8">
                                <Link
                                    to="/profile"
                                    className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white border border-[#2D3748]/20 shadow-sm text-[#2D3748] font-bold text-sm hover:bg-[#F7FAFC] transition-all"
                                    title="Go to Profile"
                                >
                                    {user.name ? user.name[0].toUpperCase() : 'U'}
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="px-4 py-2 rounded-xl text-sm font-bold bg-white text-slate-800 hover:text-slate-950 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 transition-all cursor-pointer shadow-sm"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="px-4 py-1.5 rounded-md text-sm font-medium bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md shadow-amber-500/10 transition-all"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Hamburger Button */}
                    <div className="flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? (
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            {isOpen && (
                <div className="md:hidden bg-slate-950/95 border-b border-slate-800" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <NavLink to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-900">Home</NavLink>
                        {user && (
                            <>
                                <NavLink to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-900">Dashboard</NavLink>
                                <NavLink to="/resources" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-900">Resources</NavLink>
                                <NavLink to="/upload-resource" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-900">Upload</NavLink>
                                <NavLink to="/forum" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-900">Forum</NavLink>
                                <NavLink to="/whiteboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-900">Whiteboard</NavLink>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;