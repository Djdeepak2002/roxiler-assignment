import React, { useEffect, useState, useCallback } from 'react';
import { userAPI } from '../services/api';

const UserStores = () => {
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [ratingForm, setRatingForm] = useState({ storeId: null, rating: 5 });
    const [message, setMessage] = useState({ type: '', text: '' });
    const [sortBy, setSortBy] = useState('name');
    const [sortOrder, setSortOrder] = useState('ASC');

    const fetchStores = useCallback(async () => {
        try {
            setLoading(true);
            const response = await userAPI.getStores({
                search: searchTerm,
                sortBy,
                order: sortOrder
            });

            if (response.data.success) {
                setStores(Array.isArray(response.data.data) ? response.data.data : []);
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

    const handleSubmitRating = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        try {
            const response = await userAPI.submitRating(ratingForm);
            if (response.data.success) {
                setMessage({ type: 'success', text: 'Rating submitted successfully!' });
                setRatingForm({ storeId: null, rating: 5 });
                fetchStores();
            }
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Failed to submit rating';
            setMessage({ type: 'error', text: errorMessage });
        }
    };

    const renderStars = (ratingVal) => {
        const rating = isNaN(parseFloat(ratingVal)) ? 0 : parseFloat(ratingVal);
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalf = rating - fullStars >= 0.5;

        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                stars.push(<span key={i} className="text-amber-400">★</span>);
            } else if (i === fullStars + 1 && hasHalf) {
                stars.push(<span key={i} className="text-amber-400 relative">★</span>);
            } else {
                stars.push(<span key={i} className="text-slate-600">★</span>);
            }
        }
        return stars;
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
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-white tracking-tight">Available Stores</h1>
                        <p className="text-slate-400 mt-1">Browse, search, and submit your ratings</p>
                    </div>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl p-3 mb-6">
                        ⚠️ {error}
                    </div>
                )}
                {message.text && (
                    <div className={`text-sm rounded-xl p-3 mb-6 border ${
                        message.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
                    }`}>
                        {message.type === 'success' ? '✅' : '⚠️'} {message.text}
                    </div>
                )}

                {/* Filters */}
                <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 mb-8 backdrop-blur-md flex flex-col md:flex-row items-center gap-4">
                    <div className="relative w-full md:flex-1">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">🔍</span>
                        <input
                            type="text"
                            placeholder="Search stores by name or address..."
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
                            <option value="address">Sort by Address</option>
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

                {/* Stores Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stores.map(store => (
                        <div key={store.id} className="bg-slate-900/40 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/5 flex flex-col justify-between">
                            <div>
                                <div className="flex items-start justify-between gap-4 mb-3">
                                    <h3 className="text-xl font-bold text-white leading-tight">{store.name}</h3>
                                    <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2 py-1 rounded-lg">
                                        <span className="text-xs font-bold text-amber-400">⭐ {parseFloat(store.overallRating).toFixed(1)}</span>
                                    </div>
                                </div>

                                <div className="flex gap-0.5 mb-4">
                                    {renderStars(parseFloat(store.overallRating))}
                                </div>

                                <p className="text-sm text-slate-400 mb-6 line-clamp-2">
                                    <span className="font-semibold text-slate-300">Address:</span> {store.address}
                                </p>
                            </div>

                            <div className="border-t border-slate-800/80 pt-4 mt-auto">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs text-slate-500">Your Rating Status</span>
                                    {store.userRating !== null ? (
                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
                                            Rated: {store.userRating} ⭐
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 bg-slate-800/50 px-2.5 py-0.5 rounded-full">
                                            Not Rated Yet
                                        </span>
                                    )}
                                </div>

                                {ratingForm.storeId === store.id ? (
                                    <form onSubmit={handleSubmitRating} className="bg-slate-950/60 border border-slate-800/50 rounded-xl p-4 animate-fadeIn">
                                        <label className="block text-xs font-bold text-slate-400 text-center mb-3">
                                            Select Rating Stars
                                        </label>
                                        
                                        {/* Interactive Star Buttons */}
                                        <div className="flex gap-3 justify-center mb-4">
                                            {[1, 2, 3, 4, 5].map((num) => (
                                                <button
                                                    key={num}
                                                    type="button"
                                                    onClick={() => setRatingForm({ ...ratingForm, rating: num })}
                                                    className={`text-3xl transition-transform duration-200 hover:scale-125 ${
                                                        num <= ratingForm.rating ? 'text-amber-400 scale-110' : 'text-slate-700 hover:text-slate-500'
                                                    }`}
                                                >
                                                    ★
                                                </button>
                                            ))}
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                type="submit"
                                                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2 px-3 rounded-lg shadow-lg shadow-indigo-600/10 transition-colors"
                                            >
                                                Submit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setRatingForm({ storeId: null, rating: 5 })}
                                                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold py-2 px-3 rounded-lg transition-colors"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <button
                                        onClick={() => setRatingForm({ storeId: store.id, rating: store.userRating || 5 })}
                                        className="w-full bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-indigo-400 hover:text-indigo-300 text-xs font-bold py-2.5 px-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5 active:scale-[0.98]"
                                    >
                                        {store.userRating !== null ? 'Modify Rating' : 'Submit Rating'}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {stores.length === 0 && !loading && (
                    <div className="text-center py-16 bg-slate-900/20 border border-slate-800/80 rounded-2xl backdrop-blur-md">
                        <div className="text-4xl mb-3">🏪</div>
                        <h3 className="text-lg font-bold text-white">No Stores Found</h3>
                        <p className="text-slate-500 text-sm mt-1">Try adjusting your search query or sorting options</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserStores;
