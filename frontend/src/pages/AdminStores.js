import React, { useEffect, useState, useCallback } from 'react';
import { adminAPI } from '../services/api';

const AdminStores = () => {
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', address: '' });
    const [formError, setFormError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [sortOrder, setSortOrder] = useState('ASC');

    const fetchStores = useCallback(async () => {
        try {
            setLoading(true);
            const response = await adminAPI.getStores({
                search: searchTerm,
                sortBy,
                order: sortOrder
            });

            if (response.data.success) {
                setStores(response.data.data);
            }
        } catch (err) {
            setError('Failed to load stores');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [searchTerm, sortBy, sortOrder]);

    useEffect(() => {
        fetchStores();
    }, [fetchStores]);

    const handleAddStore = async (e) => {
        e.preventDefault();
        setFormError('');

        if (!formData.name || !formData.email || !formData.address) {
            setFormError('All fields are required');
            return;
        }

        try {
            const response = await adminAPI.addStore(formData);
            if (response.data.success) {
                setFormData({ name: '', email: '', address: '' });
                setShowAddForm(false);
                fetchStores();
            }
        } catch (err) {
            setFormError(err.response?.data?.message || 'Failed to add store');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    if (loading && stores.length === 0) {
        return (
            <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950">
                <div className="flex flex-col items-center gap-3">
                    <svg className="animate-spin h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-slate-400 text-sm font-semibold">Loading stores...</span>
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
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-white tracking-tight">Manage Stores</h1>
                        <p className="text-slate-400 mt-1">Review existing business registry and register new stores</p>
                    </div>
                    <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                            showAddForm
                                ? 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'
                                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 hover:-translate-y-0.5'
                        }`}
                    >
                        {showAddForm ? 'Cancel' : 'Add Store'}
                    </button>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl p-3 mb-6">
                        ⚠️ {error}
                    </div>
                )}

                {/* Add Store Form Drawer/Panel */}
                {showAddForm && (
                    <div className="bg-slate-900/60 border border-slate-800 backdrop-blur-md rounded-2xl p-6 mb-8 shadow-2xl animate-fadeIn">
                        <h3 className="text-lg font-bold text-white mb-4">Register New Store</h3>
                        {formError && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg p-2.5 mb-4">
                                ⚠️ {formError}
                            </div>
                        )}
                        <form onSubmit={handleAddStore} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Store Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                                        placeholder="e.g. Acme Supermarket"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                                        placeholder="store@domain.com"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1.5">Address</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    rows="2"
                                    className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                                    placeholder="Street, City, Country"
                                />
                            </div>
                            <button
                                type="submit"
                                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 active:scale-[0.98] transition-all"
                            >
                                Register Store
                            </button>
                        </form>
                    </div>
                )}

                {/* Filters */}
                <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4 mb-8 backdrop-blur-md flex flex-col md:flex-row items-center gap-4">
                    <div className="relative w-full md:flex-1">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">🔍</span>
                        <input
                            type="text"
                            placeholder="Search stores..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="flex-1 md:flex-none px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                        >
                            <option value="name">Sort by Name</option>
                            <option value="email">Sort by Email</option>
                            <option value="rating">Sort by Rating</option>
                        </select>
                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            className="flex-1 md:flex-none px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                        >
                            <option value="ASC">Ascending</option>
                            <option value="DESC">Descending</option>
                        </select>
                    </div>
                </div>

                {/* Responsive Table */}
                <div className="bg-slate-900/20 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Address</th>
                                    <th className="px-6 py-4 text-right">Overall Rating</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60">
                                {stores.map(store => (
                                    <tr key={store.id} className="hover:bg-slate-900/30 transition-colors">
                                        <td className="px-6 py-4 text-sm font-semibold text-white">{store.name}</td>
                                        <td className="px-6 py-4 text-sm text-slate-400">{store.email}</td>
                                        <td className="px-6 py-4 text-sm text-slate-300 max-w-xs truncate">{store.address}</td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                                                ★ {parseFloat(store.rating).toFixed(1)}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {stores.length === 0 && !loading && (
                        <div className="text-center py-16">
                            <div className="text-4xl mb-3">🏪</div>
                            <h3 className="text-lg font-bold text-white">No Stores Found</h3>
                            <p className="text-slate-500 text-sm mt-1">Try adding a new store to the system</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminStores;
