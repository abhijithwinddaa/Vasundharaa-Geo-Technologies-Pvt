import { useState, useMemo, useCallback, memo } from 'react';

// Sample names list
const NAMES_LIST = [
    'Aarav Sharma',
    'Aditi Patel',
    'Arjun Reddy',
    'Ananya Iyer',
    'Bhavya Gupta',
    'Chetan Deshmukh',
    'Deepika Nair',
    'Dhruv Kapoor',
    'Esha Malhotra',
    'Gaurav Joshi',
    'Ishaan Verma',
    'Kavya Menon',
    'Krishna Kumar',
    'Lakshmi Rao',
    'Manish Agarwal',
    'Neha Bhatia',
    'Om Prakash Singh',
    'Priya Chopra',
    'Rahul Khanna',
    'Riya Saxena',
    'Sanjay Mehta',
    'Shreya Pillai',
    'Tanvi Kulkarni',
    'Varun Srinivasan',
    'Yash Pandey',
    'Zara Khan'
];

// Debounce hook
function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useMemo(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
}

// Highlight text component
const HighlightedText = memo(function HighlightedText({ text, highlight }) {
    if (!highlight.trim()) {
        return <span>{text}</span>;
    }

    // Escape special regex characters
    const escapedHighlight = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escapedHighlight})`, 'gi'));

    return (
        <span>
            {parts.map((part, index) =>
                part.toLowerCase() === highlight.toLowerCase() ? (
                    <span
                        key={index}
                        className="font-bold"
                        style={{ color: 'var(--accent)' }}
                    >
                        {part}
                    </span>
                ) : (
                    <span key={index}>{part}</span>
                )
            )}
        </span>
    );
});

function SearchList() {
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedQuery = useDebounce(searchQuery, 300);

    // Handle search input
    const handleSearchChange = useCallback((e) => {
        setSearchQuery(e.target.value);
    }, []);

    // Clear search
    const handleClear = useCallback(() => {
        setSearchQuery('');
    }, []);

    // Filter names based on search query
    const filteredNames = useMemo(() => {
        if (!debouncedQuery.trim()) {
            return NAMES_LIST;
        }

        const query = debouncedQuery.toLowerCase();
        return NAMES_LIST.filter(name =>
            name.toLowerCase().includes(query)
        );
    }, [debouncedQuery]);

    // Count occurrences in a name
    const countOccurrences = useCallback((text, search) => {
        if (!search.trim()) return 0;
        const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const matches = text.match(new RegExp(escapedSearch, 'gi'));
        return matches ? matches.length : 0;
    }, []);

    // Total matches across all names
    const totalMatches = useMemo(() => {
        if (!debouncedQuery.trim()) return 0;
        return filteredNames.reduce((acc, name) =>
            acc + countOccurrences(name, debouncedQuery), 0
        );
    }, [filteredNames, debouncedQuery, countOccurrences]);

    return (
        <div className="w-full max-w-lg mx-auto animate-fadeIn">
            <div className="card">
                <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                    Live Search
                </h2>

                {/* Search Input */}
                <div className="relative mb-6">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                        <svg
                            className="w-5 h-5"
                            style={{ color: 'var(--text-secondary)' }}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                    </div>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={handleSearchChange}
                        placeholder="Search names..."
                        className="w-full"
                        style={{ paddingLeft: '48px', paddingRight: '48px' }}
                    />
                    {searchQuery && (
                        <button
                            onClick={handleClear}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded transition-opacity hover:opacity-70"
                            style={{ color: 'var(--text-secondary)' }}
                            aria-label="Clear search"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </div>

                {/* Results Count */}
                <div
                    className="flex justify-between items-center mb-4 pb-4 border-b"
                    style={{ borderColor: 'var(--border-color)' }}
                >
                    <span style={{ color: 'var(--text-secondary)' }}>
                        {debouncedQuery.trim() ? (
                            <>
                                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                                    {filteredNames.length}
                                </span>
                                {' '}result{filteredNames.length !== 1 ? 's' : ''} found
                            </>
                        ) : (
                            <>
                                Showing all <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{NAMES_LIST.length}</span> names
                            </>
                        )}
                    </span>
                    {debouncedQuery.trim() && totalMatches > 0 && (
                        <span
                            className="badge"
                            style={{ backgroundColor: 'var(--bg-tertiary)' }}
                        >
                            {totalMatches} match{totalMatches !== 1 ? 'es' : ''}
                        </span>
                    )}
                </div>

                {/* Results List */}
                <div className="space-y-2 max-h-96 overflow-y-auto">
                    {filteredNames.length === 0 ? (
                        <div className="text-center py-12">
                            <svg
                                className="w-16 h-16 mx-auto mb-4 opacity-50"
                                style={{ color: 'var(--text-secondary)' }}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                            <p className="text-lg font-medium" style={{ color: 'var(--text-primary)' }}>
                                No matches found
                            </p>
                            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                                Try a different search term
                            </p>
                        </div>
                    ) : (
                        filteredNames.map((name, index) => (
                            <div
                                key={index}
                                className="p-3 rounded-lg transition-colors hover:opacity-80"
                                style={{ backgroundColor: 'var(--bg-tertiary)' }}
                            >
                                <div className="flex items-center justify-between">
                                    <span style={{ color: 'var(--text-primary)' }}>
                                        <HighlightedText text={name} highlight={debouncedQuery} />
                                    </span>
                                    {debouncedQuery.trim() && countOccurrences(name, debouncedQuery) > 1 && (
                                        <span
                                            className="text-xs opacity-70"
                                            style={{ color: 'var(--text-secondary)' }}
                                        >
                                            {countOccurrences(name, debouncedQuery)} matches
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default memo(SearchList);
