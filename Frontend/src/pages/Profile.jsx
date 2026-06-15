import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getResources, deleteResource } from '../api/resourceApi';
import { upvoteResource, downvoteResource } from '../api/voteApi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ResourceCard from '../components/ResourceCard';

/**
 * Profile Component
 * Displays user profile metadata, lists files uploaded by the user,
 * and handles resource deletes and votes.
 */
const Profile = () => {
    const { user, logout } = useAuth();

    // States
    const [userResources, setUserResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchUserResources = async () => {
            if (!user) return;
            setLoading(true);
            try {
                const data = await getResources();
                // Filter resources uploaded by current user
                const userId = user.id || user._id;
                const uploaded = data.filter(res => 
                    res.uploadedBy?._id === userId || res.uploadedBy?.id === userId
                );
                setUserResources(uploaded);
            } catch (err) {
                console.error('Failed to load user resources:', err);
                setError('Could not retrieve your uploaded materials.');
            } finally {
                setLoading(false);
            }
        };

        fetchUserResources();
    }, [user]);

    // Vote handler
    const handleVote = async (resourceId, voteType) => {
        try {
            let updated;
            if (voteType === 'upvote') {
                updated = await upvoteResource(resourceId);
            } else {
                updated = await downvoteResource(resourceId);
            }
            setUserResources(prev =>
                prev.map(r => (r._id === resourceId ? { ...r, ...updated } : r))
            );
        } catch (err) {
            console.error('Voting failed:', err);
            alert(err.message || 'Error occurred while saving vote.');
        }
    };

    // Delete resource handler
    const handleDelete = async (resourceId) => {
        if (window.confirm('Are you sure you want to delete this resource?')) {
            try {
                await deleteResource(resourceId);
                setUserResources(prev => prev.filter(r => r._id !== resourceId));
            } catch (err) {
                console.error('Deletion failed:', err);
                alert(err.message || 'Failed to delete resource.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#FAFAF8] flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 pt-28 pb-8 sm:px-6 lg:px-8 flex-1 w-full space-y-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3748]">
                        My Profile
                    </h1>
                    <p className="text-xs sm:text-sm text-[#8CA88C] mt-1">
                        Manage your account information and view your shared study files.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Account Details Card */}
                    <div className="bg-[#2D3748] border border-[#8CA88C] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl h-fit">
                        <div className="flex flex-col items-center text-center space-y-4">
                            {/* Profile Avatar */}
                            <div className="w-20 h-20 rounded-full bg-[#8CA88C] border-4 border-[#8CA88C] flex items-center justify-center text-[#FAFAF8] font-bold text-3xl shadow-lg">
                                {user?.name ? user.name[0].toUpperCase() : 'U'}
                            </div>
                            
                            <div>
                                <h2 className="text-xl font-bold text-[#FAFAF8]">{user?.name}</h2>
                                <span className="text-xs font-semibold text-[#E6E6E6] uppercase tracking-wider bg-[#2D3748]/40 border border-[#8CA88C]/50 px-2 py-0.5 rounded-full mt-1.5 inline-block">
                                    Student Account
                                </span>
                            </div>
                        </div>

                        {/* Details list */}
                        <div className="border-t border-[#8CA88C] pt-5 space-y-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-[#8CA88C] font-medium">Email Address:</span>
                                <span className="text-[#E6E6E6] font-semibold truncate max-w-[200px]" title={user?.email}>
                                    {user?.email}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#8CA88C] font-medium">Joined Date:</span>
                                <span className="text-[#E6E6E6] font-semibold">
                                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#8CA88C] font-medium">Submissions:</span>
                                <span className="text-[#E6E6E6] font-semibold">{userResources.length} files</span>
                            </div>
                        </div>

                        {/* Sign Out Button */}
                        <div className="pt-2">
                            <button
                                onClick={logout}
                                className="w-full text-center px-4 py-2.5 bg-[#2D3748]/20 hover:bg-[#2D3748]/40 border border-[#2D3748] text-[#E6E6E6] rounded-lg text-sm font-semibold transition-colors cursor-pointer"
                            >
                                Sign Out Account
                            </button>
                        </div>
                    </div>

                    {/* Right Column: User Uploaded Resources List */}
                    <div className="lg:col-span-2 space-y-4">
                        <h2 className="text-lg font-bold text-[#2D3748] flex items-center gap-2">
                            📂 My Shared Resources ({userResources.length})
                        </h2>

                        {error && (
                            <div className="bg-[#2D3748]/40 border border-[#2D3748]/80 text-[#E6E6E6] px-4 py-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        {loading ? (
                            <div className="flex justify-center items-center py-20">
                                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#8CA88C]" />
                            </div>
                        ) : userResources.length === 0 ? (
                            <div className="bg-[#2D3748]/50 border border-[#8CA88C] rounded-2xl py-16 px-4 text-center">
                                <span className="text-4xl block mb-4">📁</span>
                                <h3 className="text-base font-bold text-[#2D3748] mb-1">No uploads found</h3>
                                <p className="text-xs text-[#2E4A35] leading-relaxed max-w-xs mx-auto mb-5">
                                    You haven't uploaded any study materials yet.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {userResources.map(res => (
                                    <ResourceCard
                                        key={res._id}
                                        resource={res}
                                        onVote={handleVote}
                                        onDelete={handleDelete}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Profile;

