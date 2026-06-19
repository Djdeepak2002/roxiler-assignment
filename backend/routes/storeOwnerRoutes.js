const express = require('express');
const router = express.Router();
const { verifyToken, checkRole } = require('../middleware/auth');
const { getDashboard } = require('../controllers/storeOwnerController');

// All store owner routes are protected
router.use(verifyToken, checkRole('store_owner'));

// Dashboard
router.get('/dashboard', getDashboard);

module.exports = router;
