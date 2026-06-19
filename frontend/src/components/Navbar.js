import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    const isActive = (path) => location.pathname === path;
    const linkClass = (path) => `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
        isActive(path)
            ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
            : 'text-slate-300 hover:text-white hover:bg-slate-800'
    }`;

    // Get initials for profile avatar
    const initials = user.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'U';

    return (
        <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Brand/Logo */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
                                S
                            </div>
                            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent group-hover:text-indigo-300 transition-colors duration-300">
                                RatingStore
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center space-x-4">
                        {user.role === 'admin' && (
                            <>
                                <Link to="/admin/dashboard" className={linkClass('/admin/dashboard')}>
                                    Dashboard
                                </Link>
                                <Link to="/admin/stores" className={linkClass('/admin/stores')}>
                                    Stores
                                </Link>
                                <Link to="/admin/users" className={linkClass('/admin/users')}>
                                    Users
                                </Link>
                            </>
                        )}

                        {user.role === 'normal_user' && (
                            <>
                                <Link to="/user/stores" className={linkClass('/user/stores')}>
                                    Stores
                                </Link>
                            </>
                        )}

                        {user.role === 'store_owner' && (
                            <Link to="/store-owner/dashboard" className={linkClass('/store-owner/dashboard')}>
                                Dashboard
                            </Link>
                        )}

                        <Link to="/change-password" className={linkClass('/change-password')}>
                            Security
                        </Link>
                    </div>

                    {/* User Profile & Logout */}
                    <div className="hidden md:flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-full">
                            <div className="h-7 w-7 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-xs font-semibold text-indigo-300">
                                {initials}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-semibold text-slate-200 line-clamp-1 max-w-[120px]">{user.name}</span>
                                <span className="text-[10px] text-slate-400 capitalize">{user.role.replace('_', ' ')}</span>
                            </div>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-red-500/10 hover:shadow-red-500/20 transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Logout
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-slate-950 border-b border-slate-800 animate-fadeIn">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {user.role === 'admin' && (
                            <>
                                <Link
                                    to="/admin/dashboard"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    to="/admin/stores"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
                                >
                                    Stores
                                </Link>
                                <Link
                                    to="/admin/users"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
                                >
                                    Users
                                </Link>
                            </>
                        )}

                        {user.role === 'normal_user' && (
                            <Link
                                  to="/user/stores"
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
                              >
                                  Stores
                              </Link>
                        )}

                        {user.role === 'store_owner' && (
                            <Link
                                to="/store-owner/dashboard"
                                onClick={() => setMobileMenuOpen(false)}
                                className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
                            >
                                Dashboard
                            </Link>
                        )}

                        <Link
                            to="/change-password"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800"
                        >
                            Security
                        </Link>
                    </div>

                    <div className="pt-4 pb-3 border-t border-slate-800 px-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-xs font-semibold text-indigo-300">
                                {initials}
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-slate-200">{user.name}</div>
                                <div className="text-xs text-slate-400 capitalize">{user.role.replace('_', ' ')}</div>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-lg shadow-red-500/10 transition-all duration-300"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
