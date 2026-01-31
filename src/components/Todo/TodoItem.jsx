import { memo, useState } from 'react';

const PRIORITIES = ['low', 'medium', 'high'];

function TodoItem({ task, onToggle, onDelete, onUpdatePriority }) {
    const [showPriorityMenu, setShowPriorityMenu] = useState(false);

    const priorityColors = {
        high: 'badge-high',
        medium: 'badge-medium',
        low: 'badge-low'
    };

    return (
        <div
            className={`group flex items-center gap-4 p-4 rounded-lg transition-all duration-200 ${task.completed ? 'opacity-60' : ''
                }`}
            style={{ backgroundColor: 'var(--bg-tertiary)' }}
        >
            {/* Checkbox */}
            <button
                onClick={() => onToggle(task.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${task.completed
                        ? 'border-green-500 bg-green-500'
                        : 'border-gray-400 hover:border-gray-300'
                    }`}
                aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
            >
                {task.completed && (
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                )}
            </button>

            {/* Task Text */}
            <span
                className={`flex-1 text-sm ${task.completed ? 'line-through' : ''}`}
                style={{ color: task.completed ? 'var(--text-secondary)' : 'var(--text-primary)' }}
            >
                {task.text}
            </span>

            {/* Priority Badge with Dropdown */}
            <div className="relative">
                <button
                    onClick={() => setShowPriorityMenu(!showPriorityMenu)}
                    className={`badge ${priorityColors[task.priority]} cursor-pointer hover:opacity-80 transition-opacity`}
                >
                    {task.priority}
                </button>

                {showPriorityMenu && (
                    <>
                        <div
                            className="fixed inset-0 z-10"
                            onClick={() => setShowPriorityMenu(false)}
                        />
                        <div
                            className="absolute right-0 top-full mt-1 z-20 rounded-lg overflow-hidden shadow-lg"
                            style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                        >
                            {PRIORITIES.map(p => (
                                <button
                                    key={p}
                                    onClick={() => {
                                        onUpdatePriority(task.id, p);
                                        setShowPriorityMenu(false);
                                    }}
                                    className={`block w-full px-4 py-2 text-sm text-left hover:opacity-80 transition-opacity ${task.priority === p ? 'font-semibold' : ''
                                        }`}
                                    style={{
                                        backgroundColor: task.priority === p ? 'var(--bg-tertiary)' : 'transparent',
                                        color: 'var(--text-primary)'
                                    }}
                                >
                                    {p.charAt(0).toUpperCase() + p.slice(1)}
                                </button>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Delete Button */}
            <button
                onClick={() => onDelete(task.id)}
                className="opacity-0 group-hover:opacity-100 p-2 rounded-lg transition-all hover:bg-red-500/20"
                style={{ color: 'var(--danger)' }}
                aria-label="Delete task"
            >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                </svg>
            </button>
        </div>
    );
}

export default memo(TodoItem);
