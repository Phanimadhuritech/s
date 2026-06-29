import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Footer Component
 * Fixed: Hardcoded off-white background removed.
 * Text and hover utilities adjusted to show cleanly against dark image layers.
 */
const Footer = () => {
    return (
        <footer className="bg-[#2A2C24] text-[#CFCFEA] border-t border-slate-700/25 mt-auto w-full">
            <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Brand and Description */}
                    <div className="md:col-span-2 space-y-4">
                        <Link to="/" className="text-xl font-extrabold text-[#CFCFEA] hover:text-white transition-colors">
                            StudyVault
                        </Link>
                        <p className="text-sm max-w-sm text-[#A89B9D] leading-relaxed">
                            A collaborative platform for students to share resources, participate in forums, and collaborate in real-time on interactive whiteboards.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-bold text-[#CFCFEA] uppercase tracking-wider mb-4">
                            Platform
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/" className="text-[#A89B9D] hover:text-[#CFCFEA] transition-colors">Home</Link>
                            </li>
                            <li>
                                <Link to="/resources" className="text-[#A89B9D] hover:text-[#CFCFEA] transition-colors">Resources</Link>
                            </li>
                            <li>
                                <Link to="/forum" className="text-[#A89B9D] hover:text-[#CFCFEA] transition-colors">Community Forum</Link>
                            </li>
                            <li>
                                <Link to="/whiteboard" className="text-[#A89B9D] hover:text-[#CFCFEA] transition-colors">Interactive Whiteboard</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources Connection Links */}
                    <div>
                        <h3 className="text-sm font-bold text-[#CFCFEA] uppercase tracking-wider mb-4">
                            Connect
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[#A89B9D] hover:text-[#CFCFEA] transition-colors">
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="text-[#A89B9D] hover:text-[#CFCFEA] transition-colors">
                                    Discord
                                </a>
                            </li>
                            <li>
                                <a href="mailto:support@studyvault.edu" className="text-[#A89B9D] hover:text-[#CFCFEA] transition-colors">
                                    support@studyvault.edu
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Border & Copyright Divider Strip */}
                <div className="mt-8 pt-8 border-t border-slate-700/25 flex flex-col sm:flex-row justify-between items-center text-xs text-[#A89B9D]">
                    <p>&copy; {new Date().getFullYear()} StudyVault. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 sm:mt-0">
                        <a href="#" className="hover:text-[#CFCFEA] transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-[#CFCFEA] transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;