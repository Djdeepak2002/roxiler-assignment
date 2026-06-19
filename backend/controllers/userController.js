const { User, Store, Rating, sequelize } = require('../config/database');
const { Op, fn, col, literal, QueryTypes } = require('sequelize');

// Get all stores with user's rating
const getStores = async (req, res) => {
    try {
        const { search, sortBy = 'name', order = 'ASC' } = req.query;
        const userId = req.user.id;

        // SQL Injection protection: Allow-list sort and order parameters
        const validSortFields = ['name', 'address', 'overallRating', 'userRating'];
        const validOrder = ['ASC', 'DESC'];

        const safeSortBy = validSortFields.includes(sortBy) ? sortBy : 'name';
        const safeOrder = validOrder.includes(order.toUpperCase()) ? order.toUpperCase() : 'ASC';

        let query = `
            SELECT s.id, s.name, s.address,
            COALESCE(AVG(r.rating), 0) as overallRating,
            COALESCE(ur.rating, null) as userRating
            FROM stores s
            LEFT JOIN ratings r ON s.id = r.store_id
            LEFT JOIN ratings ur ON s.id = ur.store_id AND ur.user_id = ?
        `;

        const params = [userId];

        if (search) {
            query += ' WHERE (s.name LIKE ? OR s.address LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }

        query += ` GROUP BY s.id ORDER BY ${safeSortBy} ${safeOrder}`;

        const stores = await sequelize.query(query, { replacements: params, type: QueryTypes.SELECT });

        res.status(200).json({ success: true, data: stores });
    } catch (error) {
        console.error('Get stores error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

// Submit rating
const submitRating = async (req, res) => {
    try {
        const { storeId, rating } = req.body;
        const userId = req.user.id;

        if (!storeId || !rating) {
            return res.status(400).json({ success: false, message: 'Store ID and rating are required' });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
        }

        // Check if store exists
        const store = await Store.findByPk(storeId);

        if (!store) {
            return res.status(404).json({ success: false, message: 'Store not found' });
        }

        // Use findOrCreate to handle both insert and update
        const [ratingRecord, created] = await Rating.findOrCreate({
            where: { user_id: userId, store_id: storeId },
            defaults: { rating }
        });

        if (!created) {
            // Update existing rating
            ratingRecord.rating = rating;
            await ratingRecord.save();
        }

        res.status(200).json({ success: true, message: 'Rating submitted successfully' });
    } catch (error) {
        console.error('Submit rating error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

// Get user's submitted ratings
const getUserRatings = async (req, res) => {
    try {
        const userId = req.user.id;

        const ratings = await Rating.findAll({
            where: { user_id: userId },
            include: [
                {
                    model: Store,
                    attributes: ['name']
                }
            ],
            attributes: ['id', 'store_id', 'rating'],
            raw: true
        });

        res.status(200).json({ success: true, data: ratings });
    } catch (error) {
        console.error('Get ratings error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

module.exports = {
    getStores,
    submitRating,
    getUserRatings
};
