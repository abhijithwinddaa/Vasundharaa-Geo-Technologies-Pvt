import { useState, useMemo, useCallback, memo } from 'react';
import useLocalStorage from '../../hooks/useLocalStorage';
import TodoItem from './TodoItem';
import FilterControls from './FilterControls';

const PRIORITIES = ['low', 'medium', 'high'];

function TodoApp() {
    const [tasks, setTasks] = useLocalStorage('todo-tasks', []);
    const [inputValue, setInputValue] = useState('');
    const [priority, setPriority] = useState('medium');
    const [filter, setFilter] = useState('all');

    // Add new task
    const handleAddTask = useCallback((e) => {
        e.preventDefault();
        const trimmedValue = inputValue.trim();
        if (!trimmedValue) return;

        const newTask = {
            id: Date.now(),
            text: trimmedValue,
            completed: false,
            priority: priority,
            createdAt: new Date().toISOString()
        };

        setTasks(prev => [...prev, newTask]);
        setInputValue('');
        setPriority('medium');
    }, [inputValue, priority, setTasks]);

    // Toggle task completion
    const handleToggleComplete = useCallback((id) => {
        setTasks(prev =>
            prev.map(task =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    }, [setTasks]);

    // Delete task
    const handleDeleteTask = useCallback((id) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    }, [setTasks]);

    // Update task priority
    const handleUpdatePriority = useCallback((id, newPriority) => {
        setTasks(prev =>
            prev.map(task =>
                task.id === id ? { ...task, priority: newPriority } : task
            )
        );
    }, [setTasks]);

    // Filter tasks based on current filter
    const filteredTasks = useMemo(() => {
        switch (filter) {
            case 'active':
                return tasks.filter(task => !task.completed);
            case 'completed':
                return tasks.filter(task => task.completed);
            default:
                return tasks;
        }
    }, [tasks, filter]);

    // Sort by priority (high first)
    const sortedTasks = useMemo(() => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return [...filteredTasks].sort((a, b) =>
            priorityOrder[a.priority] - priorityOrder[b.priority]
        );
    }, [filteredTasks]);

    // Task counts
    const counts = useMemo(() => ({
        all: tasks.length,
        active: tasks.filter(t => !t.completed).length,
        completed: tasks.filter(t => t.completed).length
    }), [tasks]);

    // Clear completed tasks
    const handleClearCompleted = useCallback(() => {
        setTasks(prev => prev.filter(task => !task.completed));
    }, [setTasks]);

    return (
        <div className="w-full max-w-2xl mx-auto animate-fadeIn">
            <div className="card mb-6">
                <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                    Task Manager
                </h2>

                {/* Add Task Form */}
                <form onSubmit={handleAddTask} className="mb-6">
                    <div className="flex flex-col gap-4">
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="What needs to be done?"
                                className="flex-1"
                            />
                            <select
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                className="w-32"
                            >
                                {PRIORITIES.map(p => (
                                    <option key={p} value={p}>
                                        {p.charAt(0).toUpperCase() + p.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary w-full">
                            Add Task
                        </button>
                    </div>
                </form>

                {/* Filter Controls */}
                <FilterControls
                    filter={filter}
                    setFilter={setFilter}
                    counts={counts}
                />
            </div>

            {/* Task List */}
            <div className="card">
                {sortedTasks.length === 0 ? (
                    <div className="text-center py-12" style={{ color: 'var(--text-secondary)' }}>
                        <svg
                            className="w-16 h-16 mx-auto mb-4 opacity-50"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                            />
                        </svg>
                        <p className="text-lg font-medium">No tasks found</p>
                        <p className="text-sm mt-1">
                            {filter === 'all' ? 'Add your first task above' : `No ${filter} tasks`}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {sortedTasks.map(task => (
                            <TodoItem
                                key={task.id}
                                task={task}
                                onToggle={handleToggleComplete}
                                onDelete={handleDeleteTask}
                                onUpdatePriority={handleUpdatePriority}
                            />
                        ))}
                    </div>
                )}

                {/* Footer */}
                {tasks.length > 0 && (
                    <div className="mt-6 pt-4 border-t flex justify-between items-center" style={{ borderColor: 'var(--border-color)' }}>
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {counts.active} task{counts.active !== 1 ? 's' : ''} remaining
                        </span>
                        {counts.completed > 0 && (
                            <button
                                onClick={handleClearCompleted}
                                className="btn btn-secondary text-sm py-2"
                            >
                                Clear Completed
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default memo(TodoApp);
