import { useState, useEffect, useCallback, useRef, memo } from 'react';

const TIMER_STORAGE_KEY = 'countdown-timer-state';

function CountdownTimer() {
    const [initialTime, setInitialTime] = useState(10);
    const [timeLeft, setTimeLeft] = useState(10000); // in milliseconds
    const [status, setStatus] = useState('idle'); // idle, running, paused, completed
    const [inputValue, setInputValue] = useState('10');
    const intervalRef = useRef(null);
    const lastUpdateRef = useRef(Date.now());

    // Load saved state on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(TIMER_STORAGE_KEY);
            if (saved) {
                const { remaining, status: savedStatus, lastUpdated, initial } = JSON.parse(saved);

                if (savedStatus === 'running') {
                    const elapsed = Date.now() - lastUpdated;
                    const newTime = Math.max(0, remaining - elapsed);

                    if (newTime > 0) {
                        setTimeLeft(newTime);
                        setStatus('running');
                        setInitialTime(initial);
                        setInputValue(String(initial));
                    } else {
                        setTimeLeft(0);
                        setStatus('completed');
                        setInitialTime(initial);
                        setInputValue(String(initial));
                    }
                } else if (savedStatus === 'paused') {
                    setTimeLeft(remaining);
                    setStatus('paused');
                    setInitialTime(initial);
                    setInputValue(String(initial));
                }
            }
        } catch (error) {
            console.error('Error loading timer state:', error);
        }
    }, []);

    // Save state periodically when running
    useEffect(() => {
        if (status === 'running' || status === 'paused') {
            const state = {
                remaining: timeLeft,
                status: status,
                lastUpdated: Date.now(),
                initial: initialTime
            };
            localStorage.setItem(TIMER_STORAGE_KEY, JSON.stringify(state));
        } else if (status === 'idle' || status === 'completed') {
            localStorage.removeItem(TIMER_STORAGE_KEY);
        }
    }, [timeLeft, status, initialTime]);

    // Timer interval
    useEffect(() => {
        if (status === 'running') {
            lastUpdateRef.current = Date.now();

            intervalRef.current = setInterval(() => {
                const now = Date.now();
                const delta = now - lastUpdateRef.current;
                lastUpdateRef.current = now;

                setTimeLeft(prev => {
                    const newTime = Math.max(0, prev - delta);
                    if (newTime === 0) {
                        setStatus('completed');
                        clearInterval(intervalRef.current);
                    }
                    return newTime;
                });
            }, 10);

            return () => {
                if (intervalRef.current) {
                    clearInterval(intervalRef.current);
                }
            };
        }
    }, [status]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    // Handle input change
    const handleInputChange = useCallback((e) => {
        const value = e.target.value;
        setInputValue(value);

        const numValue = parseInt(value, 10);
        if (!isNaN(numValue) && numValue > 0) {
            setInitialTime(numValue);
            if (status === 'idle') {
                setTimeLeft(numValue * 1000);
            }
        }
    }, [status]);

    // Start timer
    const handleStart = useCallback(() => {
        const numValue = parseInt(inputValue, 10);
        if (isNaN(numValue) || numValue <= 0) return;

        setInitialTime(numValue);
        setTimeLeft(numValue * 1000);
        setStatus('running');
    }, [inputValue]);

    // Pause timer
    const handlePause = useCallback(() => {
        setStatus('paused');
    }, []);

    // Resume timer
    const handleResume = useCallback(() => {
        setStatus('running');
    }, []);

    // Reset timer
    const handleReset = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
        setTimeLeft(initialTime * 1000);
        setStatus('idle');
        localStorage.removeItem(TIMER_STORAGE_KEY);
    }, [initialTime]);

    // Format time display
    const formatTime = useCallback((ms) => {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = Math.floor((ms % 1000) / 10);

        return {
            minutes: String(minutes).padStart(2, '0'),
            seconds: String(seconds).padStart(2, '0'),
            milliseconds: String(milliseconds).padStart(2, '0')
        };
    }, []);

    const time = formatTime(timeLeft);
    const progress = initialTime > 0 ? (timeLeft / (initialTime * 1000)) * 100 : 0;

    const getStatusColor = () => {
        switch (status) {
            case 'running': return '#22c55e';
            case 'paused': return '#eab308';
            case 'completed': return '#ef4444';
            default: return 'var(--text-secondary)';
        }
    };

    const getStatusText = () => {
        switch (status) {
            case 'running': return 'Running';
            case 'paused': return 'Paused';
            case 'completed': return "Time's up!";
            default: return 'Ready';
        }
    };

    return (
        <div className="w-full max-w-lg mx-auto animate-fadeIn">
            <div className="card">
                <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: 'var(--text-primary)' }}>
                    Countdown Timer
                </h2>

                {/* Timer Display */}
                <div className="text-center mb-8">
                    <div
                        className="inline-flex items-baseline font-mono tracking-wider"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        <span className="text-6xl font-bold">{time.minutes}</span>
                        <span className="text-4xl mx-1">:</span>
                        <span className="text-6xl font-bold">{time.seconds}</span>
                        <span className="text-2xl ml-2 opacity-70">.{time.milliseconds}</span>
                    </div>

                    {/* Status Badge */}
                    <div className="mt-4">
                        <span
                            className="badge"
                            style={{
                                backgroundColor: `${getStatusColor()}20`,
                                color: getStatusColor()
                            }}
                        >
                            {getStatusText()}
                        </span>
                    </div>
                </div>

                {/* Progress Ring */}
                <div className="flex justify-center mb-8">
                    <div
                        className="h-2 w-full max-w-xs rounded-full overflow-hidden"
                        style={{ backgroundColor: 'var(--bg-tertiary)' }}
                    >
                        <div
                            className="h-full rounded-full progress-bar"
                            style={{
                                width: `${progress}%`,
                                backgroundColor: getStatusColor()
                            }}
                        />
                    </div>
                </div>

                {/* Time Input */}
                <div className="mb-6">
                    <label
                        className="block text-sm font-medium mb-2 text-center"
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        Set Timer (seconds)
                    </label>
                    <input
                        type="number"
                        value={inputValue}
                        onChange={handleInputChange}
                        min="1"
                        disabled={status === 'running' || status === 'paused'}
                        className="w-full text-center text-lg"
                        placeholder="Enter seconds"
                    />
                </div>

                {/* Controls */}
                <div className="flex gap-3 flex-wrap justify-center">
                    {status === 'idle' && (
                        <button
                            onClick={handleStart}
                            className="btn btn-primary flex-1 max-w-32"
                            disabled={!inputValue || parseInt(inputValue) <= 0}
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            Start
                        </button>
                    )}

                    {status === 'running' && (
                        <button
                            onClick={handlePause}
                            className="btn btn-secondary flex-1 max-w-32"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
                            </svg>
                            Pause
                        </button>
                    )}

                    {status === 'paused' && (
                        <button
                            onClick={handleResume}
                            className="btn btn-primary flex-1 max-w-32"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            Resume
                        </button>
                    )}

                    {(status === 'running' || status === 'paused' || status === 'completed') && (
                        <button
                            onClick={handleReset}
                            className="btn btn-secondary flex-1 max-w-32"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Reset
                        </button>
                    )}
                </div>

                {/* Completion Message */}
                {status === 'completed' && (
                    <div
                        className="mt-6 p-4 rounded-lg text-center animate-fadeIn"
                        style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
                    >
                        <span style={{ color: '#ef4444' }} className="font-semibold">
                            ⏰ Time's up!
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

export default memo(CountdownTimer);
