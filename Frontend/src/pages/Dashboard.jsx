import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getResources } from '../api/resourceApi';
import { getPosts } from '../api/forumApi';
import { upvoteResource, downvoteResource, upvotePost, downvotePost } from '../api/voteApi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ResourceCard from '../components/ResourceCard';
import QuestionCard from '../components/QuestionCard';

/**
 * Dashboard Component
 * Core dashboard panel containing quick stats, recent questions,
 * resource updates, and full socket-independent interactive triggers.
 */
const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Data lists
    const [resources, setResources] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [resourcesData, postsData] = await Promise.all([
                    getResources(),
                    getPosts()
                ]);
                setResources(resourcesData);
                setPosts(postsData);
            } catch (err) {
                console.error('Failed to load dashboard statistics:', err);
                setError('Could not retrieve recent updates. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    // Handle upvote/downvote for resources
    const handleResourceVote = async (resourceId, voteType) => {
        try {
            let updatedResource;
            if (voteType === 'upvote') {
                updatedResource = await upvoteResource(resourceId);
            } else {
                updatedResource = await downvoteResource(resourceId);
            }

            // Update local resources state list
            setResources(prev =>
                prev.map(r => (r._id === resourceId ? { ...r, ...updatedResource } : r))
            );
        } catch (err) {
            console.error('Resource voting error:', err);
            alert(err.message || 'Failed to submit vote.');
        }
    };

    // Handle upvote/downvote for posts
    const handlePostVote = async (postId, voteType) => {
        try {
            let updatedPost;
            if (voteType === 'upvote') {
                updatedPost = await upvotePost(postId);
            } else {
                updatedPost = await downvotePost(postId);
            }

            // Update local posts state list
            setPosts(prev =>
                prev.map(p => (p._id === postId ? { ...p, ...updatedPost } : p))
            );
        } catch (err) {
            console.error('Post voting error:', err);
            alert(err.message || 'Failed to submit vote.');
        }
    };

    return (
        <div className="min-h-screen bg-[#DCE3EB] flex flex-col">
            <Navbar />

            {/* Dashboard Container */}
            <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 mt-16 flex-1 w-full space-y-8">

                {/* Welcome Banner */}
                <div className="bg-[#2D3748] border border-[#8CA88C] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#8CA88C]/10 to-[#E6E6E6]/10 pointer-events-none" />
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-[#FAFAF8]">
                            Welcome back, {user?.name || 'Scholar'}!
                        </h1>
                        <p className="text-sm text-[#8CA88C] mt-1">
                            Here's what's happening today in your StudyVault workspace.
                        </p>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap gap-3 relative z-10">
                        <Link
                            to="/upload-resource"
                            className="px-4 py-2 bg-[#8CA88C] hover:bg-[#2D3748] text-[#FAFAF8] rounded-lg text-sm font-semibold transition-colors shadow"
                        >
                            + Share Resource
                        </Link>
                        <Link
                            to="/whiteboard"
                            className="px-4 py-2 bg-[#2D3748]/40 hover:bg-[#2D3748]/60 border border-[#8CA88C] text-[#E6E6E6] rounded-lg text-sm font-semibold transition-colors"
                        >
                            🎨 Join Whiteboard
                        </Link>
                    </div>
                </div>

                {error && (
                    <div className="bg-[#2D3748]/40 border border-[#2D3748]/80 text-[#E6E6E6] px-4 py-3 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                {/* Stats Panel */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="bg-[#2D3748] border border-[#8CA88C] rounded-xl p-5 shadow-sm">
                        <span className="text-xs font-semibold text-[#8CA88C] uppercase tracking-wider block">
                            Shared Resources
                        </span>
                        <span className="text-3xl font-extrabold text-[#FAFAF8] mt-1 block">
                            {loading ? '...' : resources.length}
                        </span>
                        <Link to="/resources" className="text-xs text-[#8CA88C] hover:text-[#E6E6E6] font-medium mt-3 block">
                            View vault &rarr;
                        </Link>
                    </div>

                    <div className="bg-[#2D3748] border border-[#8CA88C] rounded-xl p-5 shadow-sm">
                        <span className="text-xs font-semibold text-[#8CA88C] uppercase tracking-wider block">
                            Forum Topics
                        </span>
                        <span className="text-3xl font-extrabold text-[#FAFAF8] mt-1 block">
                            {loading ? '...' : posts.length}
                        </span>
                        <Link to="/forum" className="text-xs text-[#8CA88C] hover:text-[#E6E6E6] font-medium mt-3 block">
                            Read discussion board &rarr;
                        </Link>
                    </div>

                    <div className="bg-[#2D3748] border border-[#8CA88C] rounded-xl p-5 shadow-sm">
                        <span className="text-xs font-semibold text-[#8CA88C] uppercase tracking-wider block">
                            Whiteboard Room
                        </span>
                        <span className="text-3xl font-extrabold text-[#FAFAF8] mt-1 block">
                            Active
                        </span>
                        <Link to="/whiteboard" className="text-xs text-[#8CA88C] hover:text-[#E6E6E6] font-medium mt-3 block">
                            Launch board &rarr;
                        </Link>
                    </div>
                </div>

                {/* Main Content Grid (Recent Resources & Threads) */}
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#8CA88C]" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Recent Resources */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-bold text-black-300 flex items-center gap-2">
                                    📚 Recent Resources
                                </h2>
                                <Link to="/resources" className="text-xs text-[#8CA88C] transition-colors">
                                    View all
                                </Link>
                            </div>

                            {resources.length === 0 ? (
                                <div className="bg-[#2D3748]/50 border border-[#8CA88C] rounded-xl p-8 text-center text-[#8CA88C] text-sm">
                                    No study resources have been shared yet. Be the first to upload one!
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {resources.slice(0, 4).map(res => (
                                        <ResourceCard
                                            key={res._id}
                                            resource={res}
                                            onVote={handleResourceVote}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Recent Forum Threads */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-bold text-black-300 flex items-center gap-2">
                                    💬Discussions
                                </h2>
                                <Link to="/forum" className="text-xs text-[#8CA88C] hover:text-[#FAFAF8] transition-colors">
                                    View all
                                </Link>
                            </div>

                            {posts.length === 0 ? (
                                <div className="bg-[#2D3748]/50 border border-[#8CA88C] rounded-xl p-8 text-center text-[#8CA88C] text-sm">
                                    No discussions threads exist. Start a thread to ask your question!
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {posts.slice(0, 3).map(post => (
                                        <QuestionCard
                                            key={post._id}
                                            question={post}
                                            onVote={handlePostVote}
                                            onSelect={(id) => navigate(`/forum?postId=${id}`)}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default Dashboard;

