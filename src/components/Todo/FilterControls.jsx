import { memo } from 'react';

const FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' }
];

function FilterControls({ filter, setFilter, counts }) {
    return (
        <div className="flex gap-2 flex-wrap">
            {FILTERS.map(({ key, label }) => (
                <button
                    key={key}
                    onClick={() => setFilter(key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === key
                            ? 'bg-white text-black'
                            : 'hover:opacity-80'
                        }`}
                    style={{
                        backgroundColor: filter === key ? 'var(--accent)' : 'var(--bg-tertiary)',
                        color: filter === key ? 'var(--bg-primary)' : 'var(--text-secondary)'
                    }}
                >
                    {label}
                    <span className="ml-2 opacity-70">({counts[key]})</span>
                </button>
            ))}
        </div>
    );
}

export default memo(FilterControls);
