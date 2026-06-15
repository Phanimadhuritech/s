import React, { useState, useEffect } from 'react';

/**
 * SearchBar Component
 * A responsive and interactive search bar with filter dropdown options.
 * Fires a callback with current search criteria when users type or select options.
 *
 * Props:
 * @param {String} placeholder - Placeholder text for the input box.
 * @param {Array} filterOptions - Array of options for the filter dropdown (e.g., [{ value, label }]).
 * @param {String} initialFilter - Default selected filter value.
 * @param {Function} onSearch - Callback function returning { query: string, filter: string } when criteria changes.
 */
const SearchBar = ({
    placeholder = "Search resources, topics, or questions...",
    filterOptions = [],
    initialFilter = "",
    onSearch
}) => {
    const [query, setQuery] = useState("");
    const [selectedFilter, setSelectedFilter] = useState(initialFilter);

    // Trigger callback whenever search query or selected filter option changes
    useEffect(() => {
        const handler = setTimeout(() => {
            if (onSearch) {
                onSearch({ query, filter: selectedFilter });
            }
        }, 300); // 300ms debounce to avoid overwhelming the backend API on every keystroke

        return () => clearTimeout(handler);
    }, [query, selectedFilter]);

    const handleClear = () => {
        setQuery("");
        setSelectedFilter(initialFilter);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSearch) {
            onSearch({ query, filter: selectedFilter });
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full bg-[#2D3748] border border-[#8CA88C] rounded-xl p-3 shadow-md focus-within:border-[#8CA88C] transition-all duration-200"
        >
            <div className="flex flex-col md:flex-row gap-3">
                {/* Search Input Container */}
                <div className="relative flex-1 flex items-center">
                    {/* Search Icon */}
                    <span className="absolute left-3.5 text-[#8CA88C] text-lg">🔍</span>

                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={placeholder}
                        className="w-full bg-[#FAFAF8] border border-[#8CA88C] hover:border-[#8CA88C] focus:border-[#8CA88C] text-[#2D3748] placeholder-[#8CA88C] rounded-lg pl-10 pr-10 py-2.5 text-sm focus:outline-none transition-colors"
                    />

                    {/* Clear Search Button */}
                    {query && (
                        <button
                            type="button"
                            onClick={handleClear}
                            className="absolute right-3 p-1 rounded-full text-[#8CA88C] hover:text-[#E6E6E6] hover:bg-[#8CA88C] transition-all cursor-pointer"
                            title="Clear search"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </div>

                {/* Filter and Submit Row */}
                <div className="flex gap-2 sm:gap-3">
                    {/* Filter Dropdown */}
                    {filterOptions.length > 0 && (
                        <select
                            value={selectedFilter}
                            onChange={(e) => setSelectedFilter(e.target.value)}
                            className="bg-[#FAFAF8] border border-[#8CA88C] text-[#2D3748] hover:text-[#2D3748] px-3 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#8CA88C] cursor-pointer transition-colors w-full md:w-44"
                        >
                            <option value="">All Categories</option>
                            {filterOptions.map((opt, i) => (
                                <option key={i} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    )}

                    {/* Search Button */}
                    <button
                        type="submit"
                        className="px-5 py-2.5 bg-[#8CA88C] hover:bg-[#2D3748] text-[#FAFAF8] rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-sm shadow-[#FAFAF8]/10"
                    >
                        Search
                    </button>
                </div>
            </div>
        </form>
    );
};

export default SearchBar;

