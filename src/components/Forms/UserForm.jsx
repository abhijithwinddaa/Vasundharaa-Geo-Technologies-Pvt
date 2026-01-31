import { useState, useCallback, memo } from 'react';

const initialFormState = {
    name: '',
    email: '',
    id: '',
    password: ''
};

function UserForm() {
    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [submittedData, setSubmittedData] = useState(null);

    // Handle input change
    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    }, [errors]);

    // Validate form
    const validate = useCallback(() => {
        const tempErrors = {};

        // Name validation
        if (!formData.name.trim()) {
            tempErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            tempErrors.name = 'Name must be at least 2 characters';
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            tempErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            tempErrors.email = 'Please enter a valid email address';
        }

        // ID validation
        if (!formData.id.trim()) {
            tempErrors.id = 'ID is required';
        }

        // Password validation
        if (!formData.password) {
            tempErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            tempErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    }, [formData]);

    // Handle form submission
    const handleSubmit = useCallback((e) => {
        e.preventDefault();

        if (validate()) {
            setSubmittedData({ ...formData });
            setFormData(initialFormState);
            setErrors({});
        }
    }, [formData, validate]);

    // Toggle password visibility
    const togglePassword = useCallback(() => {
        setShowPassword(prev => !prev);
    }, []);

    return (
        <div className="w-full max-w-lg mx-auto animate-fadeIn">
            <div className="card">
                <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                    User Registration
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name Field */}
                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium mb-2"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            className={`w-full ${errors.name ? 'border-red-500' : ''}`}
                        />
                        {errors.name && <p className="error-text">{errors.name}</p>}
                    </div>

                    {/* Email Field */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium mb-2"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className={`w-full ${errors.email ? 'border-red-500' : ''}`}
                        />
                        {errors.email && <p className="error-text">{errors.email}</p>}
                    </div>

                    {/* ID Field */}
                    <div>
                        <label
                            htmlFor="id"
                            className="block text-sm font-medium mb-2"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            ID
                        </label>
                        <input
                            type="text"
                            id="id"
                            name="id"
                            value={formData.id}
                            onChange={handleChange}
                            placeholder="Enter your ID"
                            className={`w-full ${errors.id ? 'border-red-500' : ''}`}
                        />
                        {errors.id && <p className="error-text">{errors.id}</p>}
                    </div>

                    {/* Password Field */}
                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium mb-2"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className={`w-full pr-12 ${errors.password ? 'border-red-500' : ''}`}
                            />
                            <button
                                type="button"
                                onClick={togglePassword}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded transition-opacity hover:opacity-70"
                                style={{ color: 'var(--text-secondary)' }}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? (
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                    </svg>
                                ) : (
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        {errors.password && <p className="error-text">{errors.password}</p>}
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="btn btn-primary w-full mt-6">
                        Submit
                    </button>
                </form>
            </div>

            {/* Submitted Data Display */}
            {submittedData && (
                <div className="card mt-6 animate-fadeIn">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                            <svg className="w-5 h-5" style={{ color: 'var(--success)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                                Form Submitted Successfully
                            </h3>
                            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                Your data has been captured
                            </p>
                        </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--text-secondary)' }}>Name</span>
                            <span style={{ color: 'var(--text-primary)' }}>{submittedData.name}</span>
                        </div>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--text-secondary)' }}>Email</span>
                            <span style={{ color: 'var(--text-primary)' }}>{submittedData.email}</span>
                        </div>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--text-secondary)' }}>ID</span>
                            <span style={{ color: 'var(--text-primary)' }}>{submittedData.id}</span>
                        </div>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--text-secondary)' }}>Password</span>
                            <span style={{ color: 'var(--text-primary)' }}>{'•'.repeat(submittedData.password.length)}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default memo(UserForm);
