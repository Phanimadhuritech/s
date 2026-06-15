import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing your student background image asset
import bgImage from '../assets/logo.png';

/**
 * Home Component
 * Complete dark mode theme styling with a continuous fixed image background layer
 * spanning from the main header down across the features grid and footer workspace.
 */
const Home = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-[#0b0f19] flex flex-col font-sans select-none overflow-x-hidden text-white">
            <Navbar />

            {/* 1. HERO SECTION WITH FIXED BACKDROP IMAGE */}
            <header className="relative overflow-hidden py-32 sm:py-40 flex-1 flex items-center">
                {/* Background Image Layer (Fixed tracking layout position) */}
                <div 
                    className="absolute inset-0 bg-cover bg-center bg-fixed"
                    style={{ backgroundImage: `url(${bgImage})` }}
                ></div>
                
                {/* Dark Tint Overlay */}
                <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[0.5px]" />

                {/* Text & Content Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="text-center text-white">
                        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-snug max-w-4xl mx-auto">
                            Your Collaborative Space for{' '}
                            <span className="bg-gradient-to-r from-[#b39eb5] to-[#a3c2a3] bg-clip-text text-transparent">
                                Academic Excellence
                            </span>
                        </h1>
                        
                        <p className="mt-6 text-base sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                            Share notes, ask questions in our forum, and brainstorm together in real-time on our interactive multiplayer whiteboard.
                        </p>

                        {/* Action Buttons */}
                        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
                            {user ? (
                                <Link
                                    to="/dashboard"
                                    className="px-10 py-4 bg-[#8CA88C] hover:bg-[#6D7B60] text-[#FAFAF8] rounded-full font-semibold shadow-lg shadow-[#8CA88C]/20 transition-all text-base w-full sm:w-auto"
                                >
                                    Go to Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        to="/register"
                                        className="px-10 py-4 bg-[#8CA88C] hover:bg-[#6D7B60] text-[#FAFAF8] rounded-full font-semibold shadow-lg shadow-[#8CA88C]/20 transition-all text-base w-full sm:w-auto"
                                    >
                                        Get Started
                                    </Link>
                                    <Link
                                        to="/login"
                                        className="px-10 py-4 border border-white/40 hover:border-white text-white hover:bg-white/10 rounded-full font-semibold transition-all text-base w-full sm:w-auto"
                                    >
                                        Login
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* 2. FEATURES GRID SECTION WITH MATCHING FIXED IMAGE */}
            <section className="py-20 relative overflow-hidden border-b border-slate-800">
                <div 
                    className="absolute inset-0 bg-cover bg-center bg-fixed"
                    style={{ backgroundImage: `url(${bgImage})` }}
                ></div>
                <div className="absolute inset-0 bg-slate-950/85" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-white sm:text-4xl">
                            Everything you need to study together
                        </h2>
                        <p className="mt-4 text-gray-400">
                            A workspace custom-built to help students share materials, solve problems, and collaborate online.
                        </p>
                    </div>

                    {/* Cards Grid Layout Container */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        
                        {/* Feature 1: Resource Vault */}
                        <div className="bg-[#242e42]/90 border border-slate-700/50 rounded-2xl p-8 hover:scale-[1.02] transition-all shadow-xl">
                            <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-xl mb-6">
                                📚
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Resource Vault</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Upload and filter lectures, study guides, exam solutions, or cheatsheets. Access peer-shared assets whenever you need them.
                            </p>
                        </div>

                        {/* Feature 2: Peer Forums */}
                        <div className="bg-[#242e42]/90 border border-slate-700/50 rounded-2xl p-8 hover:scale-[1.02] transition-all shadow-xl">
                            <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-xl mb-6">
                                💬
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Peer Forums</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Stuck on a coding assignment or math formula? Ask the community, vote on standard solutions, and get answers in organized threads.
                            </p>
                        </div>

                        {/* Feature 3: Shared Whiteboard */}
                        <div className="bg-[#242e42]/90 border border-slate-700/50 rounded-2xl p-8 hover:scale-[1.02] transition-all shadow-xl">
                            <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-xl mb-6">
                                🎨
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Shared Whiteboard</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Bring concepts to life in real-time. Join a whiteboard room to sketch diagrams, wireframe layouts, and map complex algorithms collaboratively.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* 3. FOOTER WRAPPER SECTION CONTAINER */}
            <footer className="relative overflow-hidden bg-slate-950/95">
                {/* Mirroring the fixed background image to stay consistent through scrolling */}
                <div 
                    className="absolute inset-0 bg-cover bg-center bg-fixed opacity-40 mix-blend-overlay"
                    style={{ backgroundImage: `url(${bgImage})` }}
                ></div>
                
                {/* Internal UI components render directly over top seamlessly */}
                <div className="relative z-10 bg-slate-950/80 text-gray-300">
                    <Footer />
                </div>
            </footer>
        </div>
    );
};

export default Home;