import { useState, useCallback, useMemo, memo } from 'react';

function MultiProgressBar() {
    const [inputs, setInputs] = useState([25, 50, 75]);

    // Handle input value change
    const handleInputChange = useCallback((index, value) => {
        let numValue = parseInt(value, 10);

        // Handle empty or invalid input
        if (isNaN(numValue)) numValue = 0;

        // Clamp value between 0 and 100
        numValue = Math.max(0, Math.min(100, numValue));

        setInputs(prev => {
            const newInputs = [...prev];
            newInputs[index] = numValue;
            return newInputs;
        });
    }, []);

    // Add new input
    const addInput = useCallback(() => {
        setInputs(prev => [...prev, 50]);
    }, []);

    // Remove input
    const removeInput = useCallback((index) => {
        setInputs(prev => prev.filter((_, i) => i !== index));
    }, []);

    // Calculate average for main bar
    const average = useMemo(() => {
        if (inputs.length === 0) return 0;
        return Math.round(inputs.reduce((a, b) => a + b, 0) / inputs.length);
    }, [inputs]);

    // Get color based on value
    const getColorClass = useCallback((value) => {
        if (value < 40) return { bg: '#ef4444', label: 'Low' };
        if (value < 70) return { bg: '#eab308', label: 'Medium' };
        return { bg: '#22c55e', label: 'High' };
    }, []);

    const mainColor = getColorClass(average);

    return (
        <div className="w-full max-w-2xl mx-auto animate-fadeIn">
            <div className="card">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        Progress Tracker
                    </h2>
                    <button
                        onClick={addInput}
                        className="btn btn-secondary"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Bar
                    </button>
                </div>

                {/* Main Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                        <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                            Overall Progress
                        </span>
                        <div className="flex items-center gap-2">
                            <span
                                className="badge"
                                style={{ backgroundColor: `${mainColor.bg}20`, color: mainColor.bg }}
                            >
                                {mainColor.label}
                            </span>
                            <span className="font-bold text-xl" style={{ color: 'var(--text-primary)' }}>
                                {average}%
                            </span>
                        </div>
                    </div>
                    <div
                        className="h-6 rounded-full overflow-hidden"
                        style={{ backgroundColor: 'var(--bg-tertiary)' }}
                    >
                        <div
                            className="h-full rounded-full progress-bar"
                            style={{
                                width: `${average}%`,
                                backgroundColor: mainColor.bg
                            }}
                        />
                    </div>
                </div>

                {/* Divider */}
                <div
                    className="border-t mb-6"
                    style={{ borderColor: 'var(--border-color)' }}
                />

                {/* Sub Progress Bars */}
                <div className="space-y-5">
                    {inputs.map((value, index) => {
                        const color = getColorClass(value);
                        return (
                            <div key={index} className="animate-fadeIn">
                                <div className="flex items-center gap-4 mb-2">
                                    <span
                                        className="text-sm font-medium w-20"
                                        style={{ color: 'var(--text-secondary)' }}
                                    >
                                        Input {index + 1}
                                    </span>
                                    <input
                                        type="number"
                                        value={value}
                                        onChange={(e) => handleInputChange(index, e.target.value)}
                                        min="0"
                                        max="100"
                                        className="w-24 text-center py-2"
                                    />
                                    <div className="flex-1">
                                        <div
                                            className="h-3 rounded-full overflow-hidden"
                                            style={{ backgroundColor: 'var(--bg-tertiary)' }}
                                        >
                                            <div
                                                className="h-full rounded-full progress-bar"
                                                style={{
                                                    width: `${value}%`,
                                                    backgroundColor: color.bg
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <span
                                        className="w-12 text-right font-medium"
                                        style={{ color: 'var(--text-primary)' }}
                                    >
                                        {value}%
                                    </span>
                                    {inputs.length > 1 && (
                                        <button
                                            onClick={() => removeInput(index)}
                                            className="p-2 rounded-lg transition-colors hover:bg-red-500/20"
                                            style={{ color: 'var(--danger)' }}
                                            aria-label="Remove input"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Legend */}
                <div
                    className="mt-8 pt-4 border-t flex justify-center gap-6"
                    style={{ borderColor: 'var(--border-color)' }}
                >
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ef4444' }} />
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Low (&lt;40%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#eab308' }} />
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Medium (40-70%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#22c55e' }} />
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>High (&gt;70%)</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default memo(MultiProgressBar);
