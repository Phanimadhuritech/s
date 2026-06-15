import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * NotFound Component
 * Custom fallback route screen (404 Not Found).
 */
const NotFound = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-[#FAFAF8] flex flex-col">
            <Navbar />

            {/* Error Content */}
            <main className="flex-1 flex flex-col justify-center items-center px-4 py-16 text-center z-10 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(94,80,63,0.08),transparent_50%)] pointer-events-none" />
                
                <div className="space-y-6 max-w-md bg-[#2D3748] border border-[#8CA88C] p-8 sm:p-10 rounded-2xl shadow-2xl relative z-10">
                    <span className="text-6xl block mb-2">🔍</span>
                    
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-[#FAFAF8] tracking-tight">
                        404
                    </h1>
                    
                    <h2 className="text-lg sm:text-xl font-bold text-[#E6E6E6]">
                        Page Not Found
                    </h2>
                    
                    <p className="text-sm text-[#8CA88C] leading-relaxed">
                        The URL path you are looking for does not exist or may have been moved to another section.
                    </p>

                    <div className="pt-4">
                        {user ? (
                            <Link
                                to="/dashboard"
                                className="inline-block px-6 py-2.5 bg-[#8CA88C] hover:bg-[#2D3748] text-[#FAFAF8] rounded-lg text-sm font-semibold transition-colors shadow shadow-[#FAFAF8]/20"
                            >
                                Return to Dashboard
                            </Link>
                        ) : (
                            <Link
                                to="/"
                                className="inline-block px-6 py-2.5 bg-[#8CA88C] hover:bg-[#2D3748] text-[#FAFAF8] rounded-lg text-sm font-semibold transition-colors shadow shadow-[#FAFAF8]/20"
                            >
                                Return Home
                            </Link>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default NotFound;

