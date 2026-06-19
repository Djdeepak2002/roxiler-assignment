import React, { useEffect, useState } from 'react';
import { storeOwnerAPI } from '../services/api';

const StoreOwnerDashboard = () => {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await storeOwnerAPI.getDashboard();
                if (response.data.success) {
                    setDashboard(response.data.data);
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
                    <span className="text-slate-400 text-sm font-semibold">Loading dashboard...</span>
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
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-white tracking-tight">Store Owner Dashboard</h1>
                    <p className="text-slate-400 mt-1">Monitor your store's rating statistics and client feedback</p>
                </div>

                {dashboard && (
                    <div className="space-y-8">
                        {/* Upper Stats grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Store details */}
                            <div className="md:col-span-2 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                    <span>🏪</span> Store Profile Information
                                </h3>
                                <div className="space-y-3.5">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800/80">
                                        <span className="text-sm text-slate-400">Business Name</span>
                                        <span className="text-sm font-semibold text-white mt-1 sm:mt-0">{dashboard.store.name}</span>
                                    </div>
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800/80">
                                        <span className="text-sm text-slate-400">Contact Email</span>
                                        <span className="text-sm font-semibold text-indigo-400 mt-1 sm:mt-0">{dashboard.store.email}</span>
                                    </div>
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between">
                                        <span className="text-sm text-slate-400">Location Address</span>
                                        <span className="text-sm font-medium text-slate-300 max-w-md text-left sm:text-right mt-1 sm:mt-0">{dashboard.store.address}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Ratings metrics */}
                            <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900/60 border border-indigo-500/10 rounded-2xl p-6 backdrop-blur-md flex flex-col justify-between">
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                    <span>📈</span> Reputation Metrics
                                </h3>
                                <div className="grid grid-cols-2 gap-4 my-auto">
                                    <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 text-center">
                                        <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Average Score</span>
                                        <span className="text-2xl font-extrabold text-amber-400">⭐ {parseFloat(dashboard.averageRating).toFixed(1)}</span>
                                    </div>
                                    <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 text-center">
                                        <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Votes</span>
                                        <span className="text-2xl font-extrabold text-indigo-400">{dashboard.totalRatings}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Ratings Table Section */}
                        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
                            <h2 className="text-xl font-bold text-white mb-6">User Reviews & Ratings</h2>

                            {dashboard.ratedUsers.length > 0 ? (
                                <div className="overflow-x-auto rounded-xl border border-slate-800/80">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
                                                <th className="px-6 py-4">User Name</th>
                                                <th className="px-6 py-4">Email</th>
                                                <th className="px-6 py-4 text-right">Rating Submitted</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-800/60">
                                            {dashboard.ratedUsers.map(user => (
                                                <tr key={user.id} className="hover:bg-slate-900/30 transition-colors">
                                                    <td className="px-6 py-4 text-sm font-semibold text-white">{user.name}</td>
                                                    <td className="px-6 py-4 text-sm text-slate-400">{user.email}</td>
                                                    <td className="px-6 py-4 text-right">
                                                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                                                            {user.rating} ★
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-12 bg-slate-950/20 border border-slate-850 rounded-xl">
                                    <div className="text-3xl mb-2">⭐</div>
                                    <p className="text-slate-400 text-sm font-medium">No customer ratings yet</p>
                                    <p className="text-slate-500 text-xs mt-1">Submit votes from normal user portal to view listings here</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StoreOwnerDashboard;
