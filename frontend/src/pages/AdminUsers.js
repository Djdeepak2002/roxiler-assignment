import React, { useEffect, useState, useCallback } from 'react';
import { adminAPI } from '../services/api';
import { validateName, validateEmail, validateAddress, validatePassword } from '../utils/validators';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [storesList, setStoresList] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        password: '',
        role: 'normal_user',
        storeId: ''
    });
    const [formError, setFormError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [sortOrder, setSortOrder] = useState('ASC');

    useEffect(() => {
        const fetchStores = async () => {
            try {
                const response = await adminAPI.getStores();
                if (response.data.success) {
                    setStoresList(response.data.data);
                }
            } catch (err) {
                console.error('Failed to load stores for user selection', err);
            }
        };
        fetchStores();
    }, []);

    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            const response = await adminAPI.getUsers({
                search: searchTerm,
                sortBy,
                order: sortOrder
            });

            if (response.data.success) {
                setUsers(response.data.data);
            }
        } catch (err) {
            setError('Failed to load users');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [searchTerm, sortBy, sortOrder]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const validateAddUserForm = () => {
        if (!validateName(formData.name)) return 'Name must be 20-60 characters';
        if (!validateEmail(formData.email)) return 'Invalid email format';
        if (!validateAddress(formData.address)) return 'Address must not exceed 400 characters';
        if (!validatePassword(formData.password))
            return 'Password must be 8-16 characters with uppercase and special character';
        if (formData.role === 'store_owner' && !formData.storeId) return 'Please select a store to assign to the owner';
        return '';
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        setFormError('');

        const validationError = validateAddUserForm();
        if (validationError) {
            setFormError(validationError);
            return;
        }

        try {
            const response = await adminAPI.addUser(formData);
            if (response.data.success) {
                setFormData({
                    name: '',
                    email: '',
                    address: '',
                    password: '',
                    role: 'normal_user',
                    storeId: ''
                });
                setShowAddForm(false);
                fetchUsers();
            }
        } catch (err) {
            setFormError(err.response?.data?.message || 'Failed to add user');
        }
    };

    const handleViewDetails = async (userId) => {
        try {
            const response = await adminAPI.getUserDetails(userId);
            if (response.data.success) {
                setSelectedUser(response.data.data);
            }
        } catch (err) {
            console.error('Failed to load user details');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    if (loading && users.length === 0) {
        return (
            <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950">
                <div className="flex flex-col items-center gap-3">
                    <svg className="animate-spin h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-slate-400 text-sm font-semibold">Loading users...</span>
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
                        <h1 className="text-3xl font-extrabold text-white tracking-tight">Manage Users</h1>
                        <p className="text-slate-400 mt-1">Review existing system accounts and register new normal users or admin staff</p>
                    </div>
                    <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                            showAddForm
                                ? 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'
                                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 hover:-translate-y-0.5'
                        }`}
                    >
                        {showAddForm ? 'Cancel' : 'Add User'}
                    </button>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl p-3 mb-6">
                        ⚠️ {error}
                    </div>
                )}

                {/* Add User Form Drawer/Panel */}
                {showAddForm && (
                    <div className="bg-slate-900/60 border border-slate-800 backdrop-blur-md rounded-2xl p-6 mb-8 shadow-2xl animate-fadeIn">
                        <h3 className="text-lg font-bold text-white mb-4">Add User Account</h3>
                        {formError && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg p-2.5 mb-4">
                                ⚠️ {formError}
                            </div>
                        )}
                        <form onSubmit={handleAddUser} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-sans">Name (20-60 chars)</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                                        placeholder="Full name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-sans">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                                        placeholder="user@domain.com"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-sans">Address</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    rows="2"
                                    className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                                    placeholder="Street, City, Country"
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-sans">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                                        placeholder="••••••••"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-sans">Role</label>
                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                                    >
                                        <option value="normal_user">Normal User</option>
                                        <option value="admin">Admin</option>
                                        <option value="store_owner">Store Owner</option>
                                    </select>
                                </div>
                            </div>
                            {formData.role === 'store_owner' && (
                                <div className="animate-fadeIn">
                                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-sans">Assign Store</label>
                                    <select
                                        name="storeId"
                                        value={formData.storeId}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                                    >
                                        <option value="">-- Select Store --</option>
                                        {storesList.map(store => (
                                            <option key={store.id} value={store.id}>{store.name}</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                            <button
                                type="submit"
                                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 active:scale-[0.98] transition-all"
                            >
                                Register Account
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
                            placeholder="Search users..."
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
                            <option value="role">Sort by Role</option>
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
                                    <th className="px-6 py-4">Role</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60">
                                {users.map(user => (
                                    <tr key={user.id} className="hover:bg-slate-900/30 transition-colors">
                                        <td className="px-6 py-4 text-sm font-semibold text-white">{user.name}</td>
                                        <td className="px-6 py-4 text-sm text-slate-400">{user.email}</td>
                                        <td className="px-6 py-4 text-sm text-slate-300 max-w-xs truncate">{user.address}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                                                user.role === 'admin'
                                                    ? 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                                                    : user.role === 'store_owner'
                                                    ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                                                    : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                                            }`}>
                                                {user.role.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleViewDetails(user.id)}
                                                className="bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white px-3 py-1 rounded-lg text-xs font-bold transition-all duration-300"
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {users.length === 0 && !loading && (
                        <div className="text-center py-16">
                            <div className="text-4xl mb-3">👥</div>
                            <h3 className="text-lg font-bold text-white">No Users Found</h3>
                            <p className="text-slate-500 text-sm mt-1">Try adapting your search parameters</p>
                        </div>
                    )}
                </div>

                {/* Selected User Details Dialog Modal Overlay */}
                {selectedUser && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn" onClick={() => setSelectedUser(null)}>
                        <div className="bg-slate-900 border border-slate-800 max-w-md w-full rounded-2xl shadow-2xl overflow-hidden animate-scaleIn" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
                                <h3 className="text-lg font-bold text-white">User Details</h3>
                                <button
                                    onClick={() => setSelectedUser(null)}
                                    className="text-slate-400 hover:text-white text-xl font-bold transition-colors"
                                >
                                    &times;
                                </button>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Name</span>
                                    <span className="text-sm font-bold text-white">{selectedUser.name}</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Address</span>
                                    <span className="text-sm font-medium text-slate-300">{selectedUser.email}</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Billing/Postal Address</span>
                                    <span className="text-sm font-medium text-slate-300">{selectedUser.address}</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned Role</span>
                                    <div>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                                            selectedUser.role === 'admin'
                                                ? 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                                                : selectedUser.role === 'store_owner'
                                                ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                                                : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                                        }`}>
                                            {selectedUser.role.replace('_', ' ')}
                                        </span>
                                    </div>
                                </div>
                                {selectedUser.role === 'store_owner' && selectedUser.storeName && (
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned Store</span>
                                        <span className="text-sm font-semibold text-white">{selectedUser.storeName}</span>
                                    </div>
                                )}
                                {selectedUser.storeRating !== null && (
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Average Store Rating</span>
                                        <span className="text-sm font-bold text-amber-400">⭐ {parseFloat(selectedUser.storeRating).toFixed(1)}</span>
                                    </div>
                                )}
                            </div>
                            <div className="bg-slate-950/60 px-6 py-4 flex justify-end">
                                <button
                                    onClick={() => setSelectedUser(null)}
                                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold py-2 px-4 rounded-xl transition-colors"
                                >
                                    Close Details
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminUsers;
