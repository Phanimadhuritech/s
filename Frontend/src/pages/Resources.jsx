import React, { useState, useEffect } from 'react';
import { getResources, deleteResource } from '../api/resourceApi';
import { upvoteResource, downvoteResource } from '../api/voteApi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ResourceCard from '../components/ResourceCard';
import SearchBar from '../components/SearchBar';

/**
 * Resources Component
 * Displays study guides, cheatsheets, and documents.
 * Integrates search filter states, active loader status, deletion permissions,
 * and upvote/downvote operations.
 */
const Resources = () => {
    const [resources, setResources] = useState([]);
    const [filteredResources, setFilteredResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Filter criteria state
    const [searchParams, setSearchParams] = useState({ query: '', filter: '' });

    // Category options for dropdown
    const categoryFilterOptions = [
        { value: 'pdf', label: 'PDF Documents' },
        { value: 'doc', label: 'Word Documents/Txt' },
        { value: 'image', label: 'Image Files (JPG/PNG)' },
        { value: 'zip', label: 'Archives (ZIP/RAR)' }
    ];

    // Fetch initial list
    useEffect(() => {
        const fetchResources = async () => {
            setLoading(true);
            try {
                const data = await getResources();
                setResources(data);
                setFilteredResources(data);
            } catch (err) {
                console.error('Error fetching resources:', err);
                setError('Failed to fetch resources. Please check your connection.');
            } finally {
                setLoading(false);
            }
        };

        fetchResources();
    }, []);

    // Filter resources locally or fetch from API based on search query and fileType selection
    useEffect(() => {
        const query = searchParams.query.toLowerCase().trim();
        const category = searchParams.filter;

        let filtered = resources;

        // Apply text query (title, description, tags)
        if (query) {
            filtered = filtered.filter(res =>
                res.title?.toLowerCase().includes(query) ||
                res.description?.toLowerCase().includes(query) ||
                res.tags?.some(tag => tag.toLowerCase().includes(query))
            );
        }

        // Apply category filter matches
        if (category) {
            filtered = filtered.filter(res => {
                const lowerType = res.fileType?.toLowerCase() || '';
                if (category === 'pdf') return lowerType.includes('pdf');
                if (category === 'doc') return lowerType.includes('doc') || lowerType.includes('docx') || lowerType.includes('txt');
                if (category === 'image') return lowerType.includes('png') || lowerType.includes('jpg') || lowerType.includes('jpeg') || lowerType.includes('webp');
                if (category === 'zip') return lowerType.includes('zip') || lowerType.includes('rar') || lowerType.includes('tar');
                return true;
            });
        }

        setFilteredResources(filtered);
    }, [searchParams, resources]);

    // Handle resource upvotes & downvotes
    const handleVote = async (resourceId, voteType) => {
        try {
            let updated;
            if (voteType === 'upvote') {
                updated = await upvoteResource(resourceId);
            } else {
                updated = await downvoteResource(resourceId);
            }

            // Sync updated vote counts back to state lists
            setResources(prev =>
                prev.map(r => (r._id === resourceId ? { ...r, ...updated } : r))
            );
        } catch (err) {
            console.error('Resource voting failed:', err);
            alert(err.message || 'Error occurred while saving vote.');
        }
    };

    // Handle file deletion
    const handleDelete = async (resourceId) => {
        try {
            await deleteResource(resourceId);
            // Remove deleted resource from lists
            setResources(prev => prev.filter(r => r._id !== resourceId));
        } catch (err) {
            console.error('Resource deletion failed:', err);
            alert(err.message || 'Unauthorized or failed to delete resource.');
        }
    };

    const handleSearchChange = (params) => {
        setSearchParams(params);
    };

    return (
        <div className="min-h-screen bg-[#FAF9F6] flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 pt-28 pb-8 sm:px-6 lg:px-8 flex-1 w-full space-y-6">

                {/* Header title */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B]">
                            Study Resource Vault
                        </h1>
                        <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-semibold">
                            Browse, search, and download peer-submitted textbooks, guides, and cheatsheets.
                        </p>
                    </div>
                </div>

                {/* Filter and Search Panel */}
                <SearchBar
                    placeholder="Search by title, keywords, or tags (e.g. math, react, finals)..."
                    filterOptions={categoryFilterOptions}
                    onSearch={handleSearchChange}
                />

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm role-alert">
                        {error}
                    </div>
                )}

                {/* Grid List Section */}
                {loading ? (
                    <div className="flex justify-center items-center py-24">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F5A47]" />
                    </div>
                ) : filteredResources.length === 0 ? (
                    <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl py-20 px-4 text-center max-w-xl mx-auto mt-6 shadow-md">
                        <span className="text-4xl block mb-4">📂</span>
                        <h3 className="text-lg font-bold text-[#1E293B] mb-1">No Resources Found</h3>
                        <p className="text-sm text-[#64748B] leading-relaxed max-w-xs mx-auto">
                            We couldn't find any resources matching your search queries. Try adjusting your query or category filters.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredResources.map(resource => (
                            <ResourceCard
                                key={resource._id}
                                resource={resource}
                                onVote={handleVote}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default Resources;
