import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { validatePassword, getValidationError } from '../utils/validators';

const ChangePassword = () => {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        if (!formData.currentPassword) {
            newErrors.currentPassword = 'Current password is required';
        }

        if (!validatePassword(formData.newPassword)) {
            newErrors.newPassword = getValidationError('password', formData.newPassword);
        }

        if (formData.newPassword !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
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
        setMessage({ type: '', text: '' });

        if (!validateForm()) return;

        setLoading(true);

        try {
            const response = await authAPI.changePassword({
                currentPassword: formData.currentPassword,
                newPassword: formData.newPassword
            });

            if (response.data.success) {
                setMessage({ type: 'success', text: 'Password changed successfully!' });
                setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                setTimeout(() => navigate('/'), 2000);
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Failed to change password';
            setMessage({ type: 'error', text: errorMessage });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950 px-4 relative overflow-hidden">
            {/* Background decorative glows */}
            <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"></div>

            <div className="w-full max-w-md z-10">
                <div className="bg-slate-900/60 border border-slate-800 backdrop-blur-md rounded-2xl p-8 shadow-2xl">
                    <div className="text-center mb-8">
                        <div className="inline-flex h-12 w-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 items-center justify-center font-bold text-white text-xl shadow-lg shadow-indigo-500/20 mb-3">
                            🔒
                        </div>
                        <h2 className="text-2xl font-extrabold text-white">Change Password</h2>
                        <p className="text-slate-400 text-sm mt-1">Keep your portal secure</p>
                    </div>

                    {message.text && (
                        <div className={`text-sm rounded-xl p-3 mb-6 flex items-center gap-2 border ${
                            message.type === 'success'
                                ? 'bg-green-500/10 border-green-500/20 text-green-400'
                                : 'bg-red-500/10 border-red-500/20 text-red-400'
                        }`}>
                            <span>{message.type === 'success' ? '✅' : '⚠️'}</span>
                            <span>{message.text}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label htmlFor="currentPassword" className="block text-sm font-semibold text-slate-300 mb-1.5">
                                Current Password
                            </label>
                            <input
                                type="password"
                                id="currentPassword"
                                name="currentPassword"
                                value={formData.currentPassword}
                                onChange={handleChange}
                                className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none transition-all duration-300 ${
                                    errors.currentPassword
                                        ? 'border-red-500/50 focus:border-red-500'
                                        : 'border-slate-800 focus:border-indigo-500'
                                }`}
                                placeholder="••••••••"
                            />
                            {errors.currentPassword && (
                                <p className="text-xs text-red-400 mt-1.5">
                                    • {errors.currentPassword}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="newPassword" className="block text-sm font-semibold text-slate-300 mb-1.5">
                                New Password (8-16 chars, 1 uppercase, 1 special char)
                            </label>
                            <input
                                type="password"
                                id="newPassword"
                                name="newPassword"
                                value={formData.newPassword}
                                onChange={handleChange}
                                className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none transition-all duration-300 ${
                                    errors.newPassword
                                        ? 'border-red-500/50 focus:border-red-500'
                                        : 'border-slate-800 focus:border-indigo-500'
                                }`}
                                placeholder="••••••••"
                            />
                            {errors.newPassword && (
                                <p className="text-xs text-red-400 mt-1.5">
                                    • {errors.newPassword}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-semibold text-slate-300 mb-1.5">
                                Confirm New Password
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className={`w-full px-4 py-2.5 rounded-xl bg-slate-950 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none transition-all duration-300 ${
                                    errors.confirmPassword
                                        ? 'border-red-500/50 focus:border-red-500'
                                        : 'border-slate-800 focus:border-indigo-500'
                                }`}
                                placeholder="••••••••"
                            />
                            {errors.confirmPassword && (
                                <p className="text-xs text-red-400 mt-1.5">
                                    • {errors.confirmPassword}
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
                                    Changing...
                                </span>
                            ) : (
                                'Change Password'
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ChangePassword;
