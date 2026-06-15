import React from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * QuestionCard Component
 * Renders a single forum thread/question card with vote controls and reply count.
 * Offers a layout optimized for scanning forum lists, highlighting key statistics.
 *
 * Props:
 * @param {Object} question - The forum post/question object.
 * @param {Function} onVote - Callback trigger when upvoting/downvoting.
 * @param {Function} onSelect - Callback trigger to open/view the full thread details.
 */
const QuestionCard = ({ question, onVote, onSelect }) => {
    const { user } = useAuth();

    const {
        _id,
        title,
        content,
        author = {},
        tags = [],
        upvotes = [],
        downvotes = [],
        answers = [],
        createdAt
    } = question;

    // Calculate score balance
    const voteScore = upvotes.length - downvotes.length;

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

    // Check if user has voted
    const userId = user?.id || user?._id;
    const hasUpvoted = upvotes.includes(userId);
    const hasDownvoted = downvotes.includes(userId);

    const handleCardClick = (e) => {
        // Prevent trigger if clicking on specific interactive elements (like vote buttons)
        if (e.target.closest('.vote-btn')) return;
        if (onSelect) onSelect(_id);
    };

    return (
        <div
            onClick={handleCardClick}
            className="bg-[#2D3748] border border-[#8CA88C] hover:border-[#E6E6E6] hover:bg-[#2D3748]/80 rounded-xl p-5 shadow-sm transition-all duration-200 cursor-pointer flex flex-col sm:flex-row gap-4"
        >
            {/* Desktop Left Side Column: Vertical Voting Score Panel */}
            <div className="hidden sm:flex flex-col items-center justify-start py-1 px-2 bg-[#FAFAF8]/40 border border-[#8CA88C]/50 rounded-lg w-12 h-fit">
                <button
                    onClick={() => onVote && onVote(_id, 'upvote')}
                    className={`vote-btn p-1.5 rounded hover:bg-[#8CA88C] transition-colors cursor-pointer ${hasUpvoted ? 'text-[#8CA88C]' : 'text-[#8CA88C] hover:text-[#E6E6E6]'
                        }`}
                    title="Upvote"
                >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M4 14h6v8h4v-8h6L12 4 4 14z" />
                    </svg>
                </button>

                <span className={`text-sm font-bold my-1 ${voteScore > 0 ? 'text-[#8CA88C]' : voteScore < 0 ? 'text-[#E6E6E6]' : 'text-[#E6E6E6]'
                    }`}>
                    {voteScore}
                </span>

                <button
                    onClick={() => onVote && onVote(_id, 'downvote')}
                    className={`vote-btn p-1.5 rounded hover:bg-[#8CA88C] transition-colors cursor-pointer ${hasDownvoted ? 'text-[#E6E6E6]' : 'text-[#8CA88C] hover:text-[#E6E6E6]'
                        }`}
                    title="Downvote"
                >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M20 10h-6V2h-4v8H4l8 10 8-10z" />
                    </svg>
                </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    {/* Header: User avatar and date */}
                    <div className="flex items-center space-x-2 text-xs text-[#8CA88C] mb-2.5">
                        <div className="w-5 h-5 rounded-full bg-[#2D3748] text-[#E6E6E6] border border-[#8CA88C]/60 flex items-center justify-center font-bold text-[10px]">
                            {author.name ? author.name[0].toUpperCase() : 'U'}
                        </div>
                        <span className="font-medium text-[#E6E6E6]">{author.name || 'Anonymous'}</span>
                        <span>•</span>
                        <span>Asked {formatDate(createdAt)}</span>
                    </div>

                    {/* Question Title */}
                    <h3 className="text-base sm:text-lg font-bold text-[#FAFAF8] mb-2 transition-colors line-clamp-2">
                        {title}
                    </h3>

                    {/* Question Body Excerpt */}
                    <p className="text-sm text-[#E6E6E6] mb-4 line-clamp-3 leading-relaxed">
                        {content}
                    </p>
                </div>

                {/* Footer bar: Tags & Stats */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#8CA88C]/80 pt-4 mt-2">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                        {tags.map((tag, index) => (
                            <span
                                key={index}
                                className="text-[11px] font-medium bg-[#2D3748]/50 text-[#E6E6E6] border border-[#8CA88C]/50 px-2 py-0.5 rounded"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Stats & Mobile Votes */}
                    <div className="flex items-center space-x-4">
                        {/* Mobile Voting Indicator (Visible only on mobile screens) */}
                        <div className="flex sm:hidden items-center bg-[#FAFAF8]/60 border border-[#8CA88C]/60 rounded-lg p-0.5 space-x-1 vote-btn">
                            <button
                                onClick={() => onVote && onVote(_id, 'upvote')}
                                className={`px-2 py-1 rounded transition-colors ${hasUpvoted ? 'text-[#8CA88C] bg-[#8CA88C]/30' : 'text-[#8CA88C]'
                                    }`}
                            >
                                👍
                            </button>
                            <span className="text-xs font-semibold text-[#E6E6E6]">{voteScore}</span>
                            <button
                                onClick={() => onVote && onVote(_id, 'downvote')}
                                className={`px-2 py-1 rounded transition-colors ${hasDownvoted ? 'text-[#E6E6E6] bg-[#2D3748]/30' : 'text-[#8CA88C]'
                                    }`}
                            >
                                👎
                            </button>
                        </div>

                        {/* Replies Count */}
                        <div className="flex items-center space-x-1.5 text-[#8CA88C] text-xs bg-[#FAFAF8]/40 border border-[#8CA88C]/60 px-2.5 py-1 rounded-lg">
                            <span className="text-sm">💬</span>
                            <span className="font-semibold text-[#E6E6E6]">{answers.length}</span>
                            <span>{answers.length === 1 ? 'reply' : 'replies'}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuestionCard;

