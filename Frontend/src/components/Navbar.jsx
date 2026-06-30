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
        `px-3 py-2 rounded-md text-sm font-bold transition-all duration-200 ${isActive
            ? 'bg-[#EFF7F4] text-[#0F5A47] shadow-sm border border-[#0F5A47]/10'
            : 'text-[#535A66] hover:text-[#0F5A47] hover:bg-[#EFF7F4]/60'
        }`;

    return (
        <nav className="bg-[#FFFFFF] border-b border-slate-700/25 absolute top-0 left-0 w-full z-50 transition-all shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Brand/Logo Text */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <span className="text-xl font-extrabold text-[#1E293B]">
                                StudyVault
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center space-x-2">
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
                            <div className="flex items-center space-x-4">
                                <Link
                                    to="/profile"
                                    className="flex items-center justify-center w-10 h-10 rounded-full bg-[#0F5A47] text-white font-extrabold text-sm hover:bg-[#0A3E31] transition-all shadow-sm"
                                    title="Go to Profile"
                                >
                                    {user.name ? user.name[0].toUpperCase() : 'U'}
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="px-4 py-2 rounded-xl text-sm font-bold bg-transparent text-[#535A66] hover:text-[#0F5A47] hover:bg-[#EFF7F4] border border-[#E6E4DF] transition-all cursor-pointer shadow-sm"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="px-4 py-1.5 rounded-md text-sm font-bold bg-transparent text-[#535A66] hover:text-[#0F5A47] hover:bg-[#EFF7F4] border border-[#E6E4DF] transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="px-4 py-1.5 rounded-md text-sm font-bold bg-[#0F5A47] hover:bg-[#0A3E31] text-white transition-all shadow-sm"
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
                            className="inline-flex items-center justify-center p-2 rounded-md text-[#535A66] hover:bg-[#EFF7F4] hover:text-[#0F5A47] focus:outline-none"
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
                <div className="md:hidden bg-[#FFFFFF] border-b border-[#E6E4DF]" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <NavLink to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-[#535A66] hover:bg-[#EFF7F4] hover:text-[#0F5A47]">Home</NavLink>
                        {user && (
                            <>
                                <NavLink to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-[#535A66] hover:bg-[#EFF7F4] hover:text-[#0F5A47]">Dashboard</NavLink>
                                <NavLink to="/resources" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-[#535A66] hover:bg-[#EFF7F4] hover:text-[#0F5A47]">Resources</NavLink>
                                <NavLink to="/upload-resource" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-[#535A66] hover:bg-[#EFF7F4] hover:text-[#0F5A47]">Upload</NavLink>
                                <NavLink to="/forum" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-[#535A66] hover:bg-[#EFF7F4] hover:text-[#0F5A47]">Forum</NavLink>
                                <NavLink to="/whiteboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-[#535A66] hover:bg-[#EFF7F4] hover:text-[#0F5A47]">Whiteboard</NavLink>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
