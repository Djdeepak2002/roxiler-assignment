const express = require('express');
const router = express.Router();
const { verifyToken, checkRole } = require('../middleware/auth');
const {
    getStores,
    submitRating,
    getUserRatings
} = require('../controllers/userController');

// All user routes are protected
router.use(verifyToken, checkRole('normal_user'));

// Stores
router.get('/stores', getStores);

// Ratings
router.post('/ratings', submitRating);
router.get('/ratings', getUserRatings);

module.exports = router;
