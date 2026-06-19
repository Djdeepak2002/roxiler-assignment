const express = require('express');
const router = express.Router();
const { verifyToken, checkRole } = require('../middleware/auth');
const {
    getDashboard,
    addStore,
    addUser,
    getStores,
    getUsers,
    getUserDetails
} = require('../controllers/adminController');

// All admin routes are protected
router.use(verifyToken, checkRole('admin'));

// Dashboard
router.get('/dashboard', getDashboard);

// Stores
router.post('/stores', addStore);
router.get('/stores', getStores);

// Users
router.post('/users', addUser);
router.get('/users', getUsers);
router.get('/users/:userId', getUserDetails);

module.exports = router;
