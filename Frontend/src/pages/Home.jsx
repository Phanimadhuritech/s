import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing your student background image asset
import bgImage from '../assets/logo.png';

/**
 * Home Component
 * Updated with the new color palette. Uses a continuous fixed image background layer
 * blended with theme colors spanning from the hero down across the features and footer.
 */
const Home = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-[#FAF9F6] flex flex-col font-sans select-none overflow-x-hidden text-[#535A66]">
            <Navbar />

            {/* 1. HERO SECTION WITH FIXED BACKDROP IMAGE */}
            <header className="relative overflow-hidden py-36 sm:py-44 flex-1 flex items-center bg-[#FAF9F6]">
                {/* Background Image Layer (Fixed tracking layout position) */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed opacity-15 mix-blend-overlay"
                    style={{ backgroundImage: `url(${bgImage})` }}
                ></div>

                {/* Soft White/Warm Tint Overlay */}
                <div className="absolute inset-0 bg-[#FFFFFF]/5 backdrop-blur-[0.5px]" />

                {/* Text & Content Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="text-center">
                        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-snug max-w-4xl mx-auto text-[#1E293B]">
                            Your Collaborative Space for Academic Excellence
                        </h1>

                        <p className="mt-6 text-base sm:text-xl text-[#64748B] max-w-2xl mx-auto leading-relaxed font-semibold">
                            Share notes, ask questions in our forum, and brainstorm together in real-time on our interactive multiplayer whiteboard.
                        </p>

                        {/* Action Buttons */}
                        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
                            <Link
                                to="/resources"
                                className="px-8 py-3.5 bg-[#0F5A47] hover:bg-[#0A3E31] text-white rounded-full font-bold shadow-md transition-all text-base w-full sm:w-auto flex items-center justify-center gap-2.5 cursor-pointer"
                            >
                                <span>📚</span>
                                <span>Explore Resources</span>
                            </Link>
                            <Link
                                to="/forum"
                                className="px-8 py-3.5 bg-transparent border-2 border-[#0F5A47] text-[#0F5A47] hover:bg-[#0F5A47] hover:text-white rounded-full font-bold transition-all text-base w-full sm:w-auto flex items-center justify-center gap-2.5 cursor-pointer"
                            >
                                <span>💬</span>
                                <span>Ask a Question</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* 2. FEATURES GRID SECTION WITH MATCHING FIXED IMAGE */}
            <section className="py-20 relative overflow-hidden bg-[#FAF9F6]">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed opacity-10 mix-blend-overlay"
                    style={{ backgroundImage: `url(${bgImage})` }}
                ></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-extrabold text-[#1E293B] sm:text-4xl">
                            Everything you need to study together
                        </h2>
                        <p className="mt-4 text-[#64748B] font-semibold">
                            A workspace custom-built to help students share materials, solve problems, and collaborate online.
                        </p>
                    </div>

                    {/* Cards Grid Layout Container */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        {/* Feature 1: Resource Vault */}
                        <div className="bg-[#FFFFFF] rounded-2xl p-8 hover:scale-[1.02] transition-all shadow-sm border border-[#E6E4DF]">
                            <div className="w-12 h-12 rounded-xl bg-[#EFF7F4] border border-[#0F5A47]/20 flex items-center justify-center text-xl mb-6 text-[#0F5A47]">
                                📚
                            </div>
                            <h3 className="text-xl font-bold text-[#1E2229] mb-3">Resource Vault</h3>
                            <p className="text-[#535A66] text-sm leading-relaxed">
                                Upload and filter lectures, study guides, exam solutions, or cheatsheets. Access peer-shared assets whenever you need them.
                            </p>
                        </div>

                        {/* Feature 2: Peer Forums */}
                        <div className="bg-[#FFFFFF] rounded-2xl p-8 hover:scale-[1.02] transition-all shadow-sm border border-[#E6E4DF]">
                            <div className="w-12 h-12 rounded-xl bg-[#EFF7F4] border border-[#0F5A47]/20 flex items-center justify-center text-xl mb-6 text-[#0F5A47]">
                                💬
                            </div>
                            <h3 className="text-xl font-bold text-[#1E2229] mb-3">Peer Forums</h3>
                            <p className="text-[#535A66] text-sm leading-relaxed">
                                Stuck on a coding assignment or math formula? Ask the community, vote on standard solutions, and get answers in organized threads.
                            </p>
                        </div>

                        {/* Feature 3: Shared Whiteboard */}
                        <div className="bg-[#FFFFFF] rounded-2xl p-8 hover:scale-[1.02] transition-all shadow-sm border border-[#E6E4DF]">
                            <div className="w-12 h-12 rounded-xl bg-[#EFF7F4] border border-[#0F5A47]/20 flex items-center justify-center text-xl mb-6 text-[#0F5A47]">
                                🎨
                            </div>
                            <h3 className="text-xl font-bold text-[#1E2229] mb-3">Shared Whiteboard</h3>
                            <p className="text-[#535A66] text-sm leading-relaxed">
                                Bring concepts to life in real-time. Join a whiteboard room to sketch diagrams, wireframe layouts, and map complex algorithms collaboratively.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* 3. FOOTER WRAPPER SECTION CONTAINER */}
            <footer className="relative overflow-hidden bg-[#FAF9F6]">
                {/* Mirroring the fixed background image to stay consistent through scrolling */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed opacity-10 mix-blend-overlay"
                    style={{ backgroundImage: `url(${bgImage})` }}
                ></div>

                {/* Internal UI components render directly over top seamlessly */}
                <div className="relative z-10 text-[#1E2229]">
                    <Footer />
                </div>
            </footer>
        </div>
    );
};

export default Home;
