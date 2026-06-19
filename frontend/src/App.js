import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, PublicRoute } from './utils/ProtectedRoute';

// Components
import Navbar from './components/Navbar';

// Auth Pages
import Login from './pages/Login';
import Register from './pages/Register';
import ChangePassword from './pages/ChangePassword';
import Home from './pages/Home';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminStores from './pages/AdminStores';
import AdminUsers from './pages/AdminUsers';

// User Pages
import UserStores from './pages/UserStores';

// Store Owner Pages
import StoreOwnerDashboard from './pages/StoreOwnerDashboard';

// Global Styles
import './App.css';

function App() {
    return (
        <Router>
            <AuthProvider>
                <Navbar />
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
                    <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

                    {/* Protected Routes */}
                    <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                    <Route path="/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />

                    {/* Admin Routes */}
                    <Route
                        path="/admin/dashboard"
                        element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>}
                    />
                    <Route
                        path="/admin/stores"
                        element={<ProtectedRoute requiredRole="admin"><AdminStores /></ProtectedRoute>}
                    />
                    <Route
                        path="/admin/users"
                        element={<ProtectedRoute requiredRole="admin"><AdminUsers /></ProtectedRoute>}
                    />

                    {/* Normal User Routes */}
                    <Route
                        path="/user/stores"
                        element={<ProtectedRoute requiredRole="normal_user"><UserStores /></ProtectedRoute>}
                    />

                    {/* Store Owner Routes */}
                    <Route
                        path="/store-owner/dashboard"
                        element={<ProtectedRoute requiredRole="store_owner"><StoreOwnerDashboard /></ProtectedRoute>}
                    />

                    {/* Catch all */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;
