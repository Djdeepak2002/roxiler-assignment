import React, { useEffect, useState } from 'react';
import { adminAPI } from '../services/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await adminAPI.getDashboard();
                if (response.data.success) {
                    setStats(response.data.data);
                }
            } catch (err) {
                setError('Failed to load dashboard');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return (
            <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950">
                <div className="flex flex-col items-center gap-3">
                    <svg className="animate-spin h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-slate-400 text-sm font-semibold">Loading stats...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950 px-4">
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl p-4 max-w-md w-full text-center">
                    ⚠️ {error}
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-64px)] bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background decorative glows */}
            <div className="absolute top-10 left-10 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto z-10 relative">
                <div className="mb-10 text-center sm:text-left">
                    <h1 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">Admin Dashboard</h1>
                    <p className="text-slate-400 mt-2">Overall platform usage statistics and metrics</p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Stat card 1: Users */}
                    <div className="group bg-slate-900/40 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/5 flex items-center gap-6">
                        <div className="h-14 w-14 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                            👥
                        </div>
                        <div>
                            <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Users</span>
                            <span className="text-3xl font-extrabold text-white mt-1 block tracking-tight">
                                {stats?.totalUsers || 0}
                            </span>
                        </div>
                    </div>

                    {/* Stat card 2: Stores */}
                    <div className="group bg-slate-900/40 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/5 flex items-center gap-6">
                        <div className="h-14 w-14 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                            🏪
                        </div>
                        <div>
                            <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Stores</span>
                            <span className="text-3xl font-extrabold text-white mt-1 block tracking-tight">
                                {stats?.totalStores || 0}
                            </span>
                        </div>
                    </div>

                    {/* Stat card 3: Ratings */}
                    <div className="group bg-slate-900/40 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-pink-500/5 flex items-center gap-6">
                        <div className="h-14 w-14 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                            ⭐
                        </div>
                        <div>
                            <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Ratings</span>
                            <span className="text-3xl font-extrabold text-white mt-1 block tracking-tight">
                                {stats?.totalRatings || 0}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
