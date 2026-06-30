import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getPosts, getPostById, createPost, addReply } from '../api/forumApi';
import { upvotePost, downvotePost } from '../api/voteApi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import QuestionCard from '../components/QuestionCard';

/**
 * Forum Component
 * Complete discussion board featuring list navigation, detailed thread view,
 * voting controls, reply forms, new question creator modal, and responsive styles.
 */
const Forum = () => {
    // Sync active thread with URL query parameters (useful for redirect links)
    const [searchParams, setSearchParams] = useSearchParams();
    const activePostId = searchParams.get('postId');

    // State lists
    const [posts, setPosts] = useState([]);
    const [activePost, setActivePost] = useState(null);

    // UI states
    const [loading, setLoading] = useState(true);
    const [detailLoading, setDetailLoading] = useState(false);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [error, setError] = useState('');

    // Modal state for creating a new post
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [newContent, setNewContent] = useState('');
    const [newTags, setNewTags] = useState('');

    // Form state for creating a reply
    const [replyText, setReplyText] = useState('');

    // Fetch posts list on mount
    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            try {
                const data = await getPosts();
                setPosts(data);
            } catch (err) {
                console.error('Failed to load forum posts:', err);
                setError('Failed to fetch forum threads. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [activePostId]);

    // Fetch individual thread details if activePostId changes
    useEffect(() => {
        if (!activePostId) {
            setActivePost(null);
            return;
        }

        const fetchPostDetails = async () => {
            setDetailLoading(true);
            try {
                const data = await getPostById(activePostId);
                setActivePost(data);
            } catch (err) {
                console.error('Failed to fetch post details:', err);
                setError('Failed to load discussion thread.');
            } finally {
                setDetailLoading(false);
            }
        };

        fetchPostDetails();
    }, [activePostId]);

    // Handle voting for posts in listing or detail view
    const handlePostVote = async (postId, voteType) => {
        try {
            let updated;
            if (voteType === 'upvote') {
                updated = await upvotePost(postId);
            } else {
                updated = await downvotePost(postId);
            }

            // Sync updated vote counts to list state
            setPosts(prev =>
                prev.map(p => (p._id === postId ? { ...p, ...updated } : p))
            );

            // Sync updated vote counts to active details view state
            if (activePost && activePost._id === postId) {
                setActivePost(prev => ({ ...prev, ...updated }));
            }
        } catch (err) {
            console.error('Post voting failed:', err);
            alert(err.message || 'Error occurred while saving vote.');
        }
    };

    // Create a new forum thread
    const handleCreatePost = async (e) => {
        e.preventDefault();
        setError('');

        if (!newTitle.trim() || !newContent.trim()) {
            alert('Please fill out all fields.');
            return;
        }

        setSubmitLoading(true);
        try {
            const parsedTags = newTags.split(',')
                .map(t => t.trim().replace('#', ''))
                .filter(t => t.length > 0);

            const post = await createPost({
                title: newTitle.trim(),
                content: newContent.trim(),
                tags: parsedTags
            });

            // Insert new post at top of list
            setPosts(prev => [post, ...prev]);

            // Clear inputs & close modal
            setNewTitle('');
            setNewContent('');
            setNewTags('');
            setIsCreateModalOpen(false);

            // Automatically open newly created post details
            setSearchParams({ postId: post._id });
        } catch (err) {
            console.error('Failed to submit question:', err);
            setError(err.message || 'Failed to submit thread.');
        } finally {
            setSubmitLoading(false);
        }
    };

    // Submit a reply
    const handleAddReply = async (e) => {
        e.preventDefault();
        if (!replyText.trim()) return;

        setSubmitLoading(true);
        try {
            const response = await addReply(activePostId, {
                content: replyText.trim()
            });

            if (response && Array.isArray(response.answers)) {
                setActivePost(response);
            } else {
                setActivePost(prev => ({
                    ...prev,
                    answers: [...(prev?.answers || []), response]
                }));
            }

            setReplyText('');
        } catch (err) {
            console.error('Failed to submit reply:', err);
            setError(err.message || 'Failed to post reply.');
        } finally {
            setSubmitLoading(false);
        }
    };

    const handleSelectPost = (postId) => {
        setSearchParams({ postId });
    };

    const handleBackToList = () => {
        setSearchParams({});
    };

    return (
        <div className="min-h-screen bg-[#FAF9F6] flex flex-col">
            <Navbar />

            <main className="max-w-5xl mx-auto px-4 pt-28 pb-8 sm:px-6 lg:px-8 flex-1 w-full space-y-6">

                {/* Header Panel */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                            Student Forums
                        </h1>
                        <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-semibold">
                            Ask questions, seek help for homework, and share guides with fellow students.
                        </p>
                    </div>

                    {!activePostId && (
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="px-5 py-2.5 bg-[#0F5A47] hover:bg-[#0A3E31] text-white rounded-lg text-sm font-bold transition-all shadow-md cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                        >
                            <span className="text-white text-base leading-none font-extrabold">+</span>
                            <span>Ask a Question</span>
                        </button>
                    )}
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                {/* Loading indicator */}
                {loading && !activePostId ? (
                    <div className="flex justify-center items-center py-24">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F5A47]" />
                    </div>
                ) : activePostId ? (

                    /* ========================================================================= */
                    /* THREAD DETAILED VIEW                                                      */
                    /* ========================================================================= */
                    detailLoading || !activePost ? (
                        <div className="flex justify-center items-center py-24">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F5A47]" />
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Back link */}
                            <button
                                onClick={handleBackToList}
                                className="inline-flex items-center text-xs font-bold text-[#64748B] hover:text-[#0F5A47] transition-colors cursor-pointer"
                            >
                                &larr; Back to discussion list
                            </button>

                            {/* Detailed Thread Card */}
                            <div className="bg-[#FFFFFF] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-md">
                                <div>
                                    {/* Author & Date */}
                                    <div className="flex items-center space-x-2.5 text-xs text-slate-500 mb-3">
                                        <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 border border-slate-300 flex items-center justify-center font-bold text-xs">
                                            {activePost.author?.name ? activePost.author.name[0].toUpperCase() : 'U'}
                                        </div>
                                        <span className="font-bold text-slate-800">{activePost.author?.name || 'Anonymous'}</span>
                                        <span>•</span>
                                        <span>Posted {new Date(activePost.createdAt).toLocaleString()}</span>
                                    </div>

                                    {/* Title */}
                                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 leading-snug">
                                        {activePost.title}
                                    </h2>
                                </div>

                                {/* Content Body */}
                                <p className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                                    {activePost.content}
                                </p>

                                {/* Tags list */}
                                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                                    {activePost.tags?.map((tag, i) => (
                                        <span key={i} className="text-xs font-semibold bg-[#D9E8E5]/15 text-[#64748B] border border-[#D9E8E5]/30 px-2.5 py-1 rounded">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Score & Votes controls */}
                                <div className="flex items-center space-x-3 bg-slate-50 w-fit p-1 border border-slate-200 rounded-xl">
                                    <button
                                        onClick={() => handlePostVote(activePost._id, 'upvote')}
                                        className="p-2 text-[#0F5A47] hover:bg-[#0F5A47]/10 rounded-lg transition-colors cursor-pointer font-bold"
                                    >
                                        👍 Upvote ({activePost.upvotes?.length || 0})
                                    </button>
                                    <span className="text-slate-300">|</span>
                                    <button
                                        onClick={() => handlePostVote(activePost._id, 'downvote')}
                                        className="p-2 text-slate-500 hover:text-[#0A3E31] hover:bg-[#0A3E31]/10 rounded-lg transition-colors cursor-pointer font-bold"
                                    >
                                        👎 Downvote ({activePost.downvotes?.length || 0})
                                    </button>
                                </div>
                            </div>

                            {/* Replies List Section */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-slate-800">
                                    Responses ({activePost.answers?.length || 0})
                                </h3>

                                {activePost.answers?.length === 0 ? (
                                    <div className="bg-[#FFFFFF] border border-slate-200 rounded-xl p-8 text-center text-slate-500 text-sm shadow-sm">
                                        No replies yet. Be the first to answer this question!
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {activePost.answers.map((reply, i) => (
                                            <div key={i} className="bg-[#FFFFFF] border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
                                                <div className="flex items-center space-x-2 text-xs text-slate-500">
                                                    <div className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 border border-slate-300 flex items-center justify-center font-bold text-[10px]">
                                                        {reply.author?.name ? reply.author.name[0].toUpperCase() : 'U'}
                                                    </div>
                                                    <span className="font-bold text-slate-700">{reply.author?.name || 'Anonymous'}</span>
                                                    <span>•</span>
                                                    <span>{new Date(reply.createdAt).toLocaleString()}</span>
                                                </div>
                                                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
                                                    {reply.content}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* New Reply Form */}
                            <form onSubmit={handleAddReply} className="bg-[#FFFFFF] border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
                                <label htmlFor="reply" className="block text-sm font-bold text-slate-700">
                                    Your Answer
                                </label>
                                <textarea
                                    id="reply"
                                    rows="4"
                                    value={replyText}
                                    onChange={(e) => setReplyText(e.target.value)}
                                    placeholder="Write your answer, solution, or comment here..."
                                    required
                                    disabled={submitLoading}
                                    className="w-full px-3.5 py-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2F6F68] focus:border-[#2F6F68] text-sm disabled:opacity-50 transition-colors"
                                />
                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={submitLoading || !replyText.trim()}
                                        className="px-5 py-2.5 bg-[#0F5A47] hover:bg-[#0A3E31] text-white rounded-lg text-xs font-bold transition-all shadow-md cursor-pointer disabled:opacity-50"
                                    >
                                        Post Reply
                                    </button>
                                </div>
                            </form>
                        </div>
                    )
                ) : (

                    /* ========================================================================= */
                    /* LISTING VIEW                                                              */
                    /* ========================================================================= */
                    posts.length === 0 ? (
                        <div className="bg-[#FFFFFF] border border-slate-200 rounded-2xl py-20 px-4 text-center max-w-xl mx-auto mt-6 shadow-sm">
                            <span className="text-4xl block mb-4">💬</span>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">No Discussions Yet</h3>
                            <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                                No questions have been posted yet. Click "+ Ask a Question" above to start the first conversation!
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {posts.map(post => (
                                <QuestionCard
                                    key={post._id}
                                    question={post}
                                    onVote={handlePostVote}
                                    onSelect={handleSelectPost}
                                />
                            ))}
                        </div>
                    )
                )}
            </main>

            {/* Create Post Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                    <div className="bg-[#FFFFFF] border border-slate-200 rounded-2xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-800">Ask a Question</h2>
                            <button
                                onClick={() => setIsCreateModalOpen(false)}
                                className="text-slate-400 hover:text-[#0F5A47] text-lg font-bold cursor-pointer"
                            >
                                &times;
                            </button>
                        </div>

                        <form onSubmit={handleCreatePost} className="space-y-5">
                            {/* Title */}
                            <div>
                                <label htmlFor="modal-title" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                    Question Title
                                </label>
                                <input
                                    type="text"
                                    id="modal-title"
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                    placeholder="e.g. How to balance a binary search tree in Java?"
                                    required
                                    disabled={submitLoading}
                                    className="w-full px-3.5 py-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] text-sm disabled:opacity-5 transition-colors"
                                />
                            </div>

                            {/* Content Description */}
                            <div>
                                <label htmlFor="modal-content" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                    Description / Details
                                </label>
                                <textarea
                                    id="modal-content"
                                    rows="5"
                                    value={newContent}
                                    onChange={(e) => setNewContent(e.target.value)}
                                    placeholder="Provide details about your problem, error codes, and what you have tried so far..."
                                    required
                                    disabled={submitLoading}
                                    className="w-full px-3.5 py-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] text-sm disabled:opacity-5 transition-colors"
                                />
                            </div>

                            {/* Tags */}
                            <div>
                                <label htmlFor="modal-tags" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                    Tags (Comma Separated)
                                </label>
                                <input
                                    type="text"
                                    id="modal-tags"
                                    value={newTags}
                                    onChange={(e) => setNewTags(e.target.value)}
                                    placeholder="e.g. trees, dsa, java, helper"
                                    disabled={submitLoading}
                                    className="w-full px-3.5 py-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] text-sm disabled:opacity-5 transition-colors"
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-end space-x-4 pt-4 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setIsCreateModalOpen(false)}
                                    disabled={submitLoading}
                                    className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-sm font-bold cursor-pointer disabled:opacity-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitLoading}
                                    className="px-5 py-2.5 bg-[#0F5A47] hover:bg-[#0A3E31] text-white rounded-lg text-sm font-bold cursor-pointer disabled:opacity-50"
                                >
                                    {submitLoading ? 'Submitting...' : 'Post Question'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default Forum;
