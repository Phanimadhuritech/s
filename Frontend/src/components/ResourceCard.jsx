import React from 'react';
import { useAuth } from '../context/AuthContext';

const getFullFileUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) {
        return url;
    }
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';
    const baseUrl = apiUrl.replace('/api', '');
    return `${baseUrl}${url}`;
};

/**
 * ResourceCard Component
 * Displays a single resource (PDF, Image, Document, code sheet, etc.) in a styled card.
 * Handles styling dynamic icons by file extension, tags display, uploader information,
 * voting state (upvotes/downvotes counter), download redirect, and uploader deletion action.
 *
 * Props:
 * @param {Object} resource - The resource data object.
 * @param {Function} onVote - Callback trigger when upvoting/downvoting a resource.
 * @param {Function} onDelete - Callback trigger when deleting the resource.
 */
const ResourceCard = ({ resource, onVote, onDelete }) => {
    const { user } = useAuth();

    const {
        _id,
        title,
        description,
        fileUrl,
        fileType,
        tags = [],
        upvotes = [],
        downvotes = [],
        uploadedBy = {},
        createdAt
    } = resource;

    // Determine icon and color based on fileType
    const getFileIcon = (type) => {
        const lowerType = type?.toLowerCase() || '';
        if (lowerType.includes('pdf')) {
            return {
                icon: '📄',
                color: 'bg-[#2D3748] text-[#E6E6E6] border-[#2D3748]',
                badge: 'PDF'
            };
        }
        if (lowerType.includes('doc') || lowerType.includes('docx') || lowerType.includes('txt')) {
            return {
                icon: '📝',
                color: 'bg-[#2D3748] text-[#E6E6E6] border-[#8CA88C]',
                badge: 'DOC'
            };
        }
        if (lowerType.includes('png') || lowerType.includes('jpg') || lowerType.includes('jpeg') || lowerType.includes('webp')) {
            return {
                icon: '🖼️',
                color: 'bg-[#8CA88C] text-[#FAFAF8] border-[#8CA88C]',
                badge: 'IMG'
            };
        }
        if (lowerType.includes('zip') || lowerType.includes('rar') || lowerType.includes('tar')) {
            return {
                icon: '📦',
                color: 'bg-[#8CA88C] text-[#FAFAF8] border-[#8CA88C]',
                badge: 'ZIP'
            };
        }
        return {
            icon: '📁',
            color: 'bg-[#8CA88C] text-[#FAFAF8] border-[#8CA88C]',
            badge: 'FILE'
        };
    };

    const fileMeta = getFileIcon(fileType);

    // Format date string nicely
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    // Check if the current user has already upvoted or downvoted
    const userId = user?.id || user?._id;
    const hasUpvoted = upvotes.includes(userId);
    const hasDownvoted = downvotes.includes(userId);

    // Check if the current user is the owner of the resource
    const isOwner = userId && (uploadedBy._id === userId || uploadedBy.id === userId);

    return (
        <div className="bg-[#2D3748] border border-[#8CA88C] hover:border-[#8CA88C] rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
            <div>
                {/* Header: File Icon & Action Badges */}
                <div className="flex justify-between items-start mb-4">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-lg border ${fileMeta.color} font-bold text-lg`}>
                        {fileMeta.icon}
                    </div>
                    <div className="flex space-x-2">
                        <span className="px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider bg-[#8CA88C] border border-[#8CA88C] text-[#FAFAF8]">
                            {fileMeta.badge}
                        </span>
                        {isOwner && onDelete && (
                            <button
                                onClick={() => onDelete(_id)}
                                className="p-1 text-[#8CA88C] hover:text-[#E6E6E6] hover:bg-[#8CA88C] rounded transition-colors cursor-pointer"
                                title="Delete Resource"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>

                {/* Title and Description */}
                <h3 className="text-lg font-bold text-[#FAFAF8] line-clamp-1 mb-2" title={title}>
                    {title}
                </h3>
                <p className="text-sm text-[#E6E6E6] line-clamp-2 mb-4 leading-relaxed h-10">
                    {description || 'No description provided.'}
                </p>

                {/* Tags List */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                    {tags.slice(0, 3).map((tag, index) => (
                        <span
                            key={index}
                            className="text-[11px] font-medium bg-[#2D3748]/40 text-[#E6E6E6] border border-[#8CA88C]/50 px-2 py-0.5 rounded-full"
                        >
                            #{tag}
                        </span>
                    ))}
                    {tags.length > 3 && (
                        <span className="text-[11px] text-[#8CA88C] px-1 py-0.5">
                            +{tags.length - 3} more
                        </span>
                    )}
                </div>
            </div>

            {/* Footer details: Metadata, Votes, Actions */}
            <div className="border-t border-[#8CA88C]/80 pt-4 mt-2">
                <div className="flex items-center justify-between text-xs text-[#8CA88C] mb-3">
                    <span className="truncate max-w-[120px]">
                        By <strong className="text-[#E6E6E6] font-medium">{uploadedBy.name || 'Anonymous'}</strong>
                    </span>
                    <span>{formatDate(createdAt)}</span>
                </div>

                <div className="flex items-center justify-between">
                    {/* Voting section */}
                    <div className="flex items-center bg-[#FAFAF8]/60 border border-[#8CA88C]/50 rounded-lg p-0.5 space-x-1">
                        <button
                            onClick={() => onVote && onVote(_id, 'upvote')}
                            className={`px-2 py-1 rounded transition-colors flex items-center space-x-1 cursor-pointer ${hasUpvoted
                                    ? 'text-[#8CA88C] bg-[#8CA88C]/40'
                                    : 'text-[#8CA88C] hover:text-[#E6E6E6]'
                                }`}
                            title="Upvote"
                        >
                            <span>👍</span>
                            <span className="font-semibold text-[11px]">{upvotes.length}</span>
                        </button>
                        <span className="text-[#8CA88C]">|</span>
                        <button
                            onClick={() => onVote && onVote(_id, 'downvote')}
                            className={`px-2 py-1 rounded transition-colors flex items-center space-x-1 cursor-pointer ${hasDownvoted
                                    ? 'text-[#E6E6E6] bg-[#2D3748]/40'
                                    : 'text-[#8CA88C] hover:text-[#E6E6E6]'
                                }`}
                            title="Downvote"
                        >
                            <span>👎</span>
                            <span className="font-semibold text-[11px]">{downvotes.length}</span>
                        </button>
                    </div>

                    {/* View/Download link button */}
                    {fileUrl ? (
                        <a
                            href={getFullFileUrl(fileUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 text-xs font-semibold bg-[#8CA88C] hover:bg-[#2D3748] text-[#FAFAF8] px-3 py-1.5 rounded-lg shadow-sm hover:shadow transition-colors"
                        >
                            <span>View File</span>
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    ) : (
                        <span className="text-xs text-[#8CA88C]/80 italic">No File Link</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResourceCard;

