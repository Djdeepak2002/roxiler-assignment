import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Home = () => {
    const { user } = useAuth();

    if (!user) {
        return (
            <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950 px-4 relative overflow-hidden">
                {/* Background decorative glows */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>

                <div className="text-center max-w-2xl z-10">
                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6">
                        Welcome to <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">RatingStore</span>
                    </h1>
                    <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                        A comprehensive platform for rating stores, managing user feedback, and monitoring business metrics in real-time.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link to="/login" className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-white shadow-lg shadow-indigo-600/20 hover:-translate-y-0.5 transition-all duration-300">
                            Get Started
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-64px)] bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background decorative glows */}
            <div className="absolute top-10 left-10 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>

            <div className="max-w-4xl mx-auto z-10 relative">
                {/* Profile Card */}
                <div className="bg-slate-900/60 border border-slate-800 backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-2xl mb-8">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-3xl font-extrabold text-white shadow-xl shadow-indigo-500/10">
                            {user.name ? user.name[0].toUpperCase() : 'U'}
                        </div>
                        <div className="text-center sm:text-left">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-2 uppercase tracking-wide">
                                {user.role.replace('_', ' ')}
                            </span>
                            <h1 className="text-3xl font-extrabold text-white">Welcome back, {user.name}!</h1>
                            <p className="text-slate-400 mt-1">Logged in as {user.email}</p>
                        </div>
                    </div>
                </div>

                {/* Dashboard Previews based on Role */}
                <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-md">
                    <h2 className="text-xl font-bold text-white mb-4">Your Portal Activities</h2>
                    
                    {user.role === 'admin' && (
                        <div>
                            <p className="text-slate-400 mb-6">
                                As an administrator, you have complete oversight over the RatingStore platform.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Link to="/admin/dashboard" className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800/60 hover:border-slate-700 transition-all duration-300 group">
                                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">📊 Platform Stats</h3>
                                    <p className="text-sm text-slate-400 mt-2">View system-wide total users, stores, and ratings metrics.</p>
                                </Link>
                                <Link to="/admin/stores" className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800/60 hover:border-slate-700 transition-all duration-300 group">
                                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">🏪 Store Directory</h3>
                                    <p className="text-sm text-slate-400 mt-2">Add new stores, search through listings, and manage overall rankings.</p>
                                </Link>
                                <Link to="/admin/users" className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800/60 hover:border-slate-700 transition-all duration-300 group">
                                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">👥 User Accounts</h3>
                                    <p className="text-sm text-slate-400 mt-2">Create store owners and admin staff, and inspect detailed profiles.</p>
                                </Link>
                                <Link to="/change-password" className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800/60 hover:border-slate-700 transition-all duration-300 group">
                                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">🔒 Security Settings</h3>
                                    <p className="text-sm text-slate-400 mt-2">Update your administrative credentials securely.</p>
                                </Link>
                            </div>
                        </div>
                    )}

                    {user.role === 'normal_user' && (
                        <div>
                            <p className="text-slate-400 mb-6">
                                Browse store profiles, view current ratings, and contribute your feedback to help others.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Link to="/user/stores" className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800/60 hover:border-slate-700 transition-all duration-300 group">
                                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">🔍 Explore Stores</h3>
                                    <p className="text-sm text-slate-400 mt-2">Search, sort, and review stores. Rate your experience from 1 to 5 stars.</p>
                                </Link>
                                <Link to="/change-password" className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800/60 hover:border-slate-700 transition-all duration-300 group">
                                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">🔒 Security Settings</h3>
                                    <p className="text-sm text-slate-400 mt-2">Update your personal account password at any time.</p>
                                </Link>
                            </div>
                        </div>
                    )}

                    {user.role === 'store_owner' && (
                        <div>
                            <p className="text-slate-400 mb-6">
                                Keep track of your business reputation, overall score, and user submissions.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Link to="/store-owner/dashboard" className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800/60 hover:border-slate-700 transition-all duration-300 group">
                                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">📈 Business Summary</h3>
                                    <p className="text-sm text-slate-400 mt-2">View real-time ratings history, feedback logs, and customer details.</p>
                                </Link>
                                <Link to="/change-password" className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800/60 hover:border-slate-700 transition-all duration-300 group">
                                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">🔒 Security Settings</h3>
                                    <p className="text-sm text-slate-400 mt-2">Maintain secure portal credentials.</p>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
