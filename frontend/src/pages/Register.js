import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { validateName, validateEmail, validateAddress, validatePassword, getValidationError } from '../utils/validators';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [generalError, setGeneralError] = useState('');

    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        if (!validateName(formData.name)) {
            newErrors.name = getValidationError('name', formData.name);
        }

        if (!validateEmail(formData.email)) {
            newErrors.email = getValidationError('email', formData.email);
        }

        if (!validateAddress(formData.address)) {
            newErrors.address = getValidationError('address', formData.address);
        }

        if (!validatePassword(formData.password)) {
            newErrors.password = getValidationError('password', formData.password);
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setGeneralError('');
        setSuccessMessage('');

        if (!validateForm()) return;

        setLoading(true);

        try {
            const response = await authAPI.register(formData);

            if (response.data.success) {
                setSuccessMessage('Registration successful! Redirecting to login...');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';
            setGeneralError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950 px-4 py-8 relative overflow-hidden">
            {/* Background decorative glows */}
            <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"></div>

            <div className="w-full max-w-md z-10">
                <div className="bg-slate-900/60 border border-slate-800 backdrop-blur-md rounded-2xl p-8 shadow-2xl">
                    <div className="text-center mb-8">
                        <div className="inline-flex h-12 w-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 items-center justify-center font-bold text-white text-xl shadow-lg shadow-indigo-500/20 mb-3">
                            S
                        </div>
                        <h2 className="text-2xl font-extrabold text-white">Create Account</h2>
                        <p className="text-slate-400 text-sm mt-1">Get started with RatingStore</p>
                    </div>

                    {generalError && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl p-3 mb-6 flex items-center gap-2">
                            <span>⚠️</span>
                            <span>{generalError}</span>
                        </div>
                    )}
                    {successMessage && (
                        <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-sm rounded-xl p-3 mb-6 flex items-center gap-2">
                            <span>✅</span>
                            <span>{successMessage}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-slate-300 mb-1.5">
                                Full Name (20-60 characters)
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none transition-all duration-300 ${
                                    errors.name
                                        ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500/50'
                                        : 'border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50'
                                }`}
                                placeholder="Your full name"
                            />
                            {errors.name && (
                                <p className="text-xs text-red-400 mt-1.5">
                                    • {errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-slate-300 mb-1.5">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none transition-all duration-300 ${
                                    errors.email
                                        ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500/50'
                                        : 'border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50'
                                }`}
                                placeholder="name@example.com"
                            />
                            {errors.email && (
                                <p className="text-xs text-red-400 mt-1.5">
                                    • {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="address" className="block text-sm font-semibold text-slate-300 mb-1.5">
                                Address (Max 400 characters)
                            </label>
                            <textarea
                                id="address"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none transition-all duration-300 resize-none ${
                                    errors.address
                                        ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500/50'
                                        : 'border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50'
                                }`}
                                rows="3"
                                placeholder="Your complete address"
                            />
                            {errors.address && (
                                <p className="text-xs text-red-400 mt-1.5">
                                    • {errors.address}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-semibold text-slate-300 mb-1.5">
                                Password (8-16 chars, 1 uppercase, 1 special char)
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none transition-all duration-300 ${
                                    errors.password
                                        ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500/50'
                                        : 'border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50'
                                }`}
                                placeholder="••••••••"
                            />
                            {errors.password && (
                                <p className="text-xs text-red-400 mt-1.5">
                                    • {errors.password}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-3 px-4 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none mt-2"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Registering...
                                </span>
                            ) : (
                                'Register'
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm border-t border-slate-800/80 pt-6">
                        <p className="text-slate-400">
                            Already have an account?{' '}
                            <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
                                Login here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
