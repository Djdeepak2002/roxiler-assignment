const { User, Store, Rating } = require('../config/database');
const { fn, col } = require('sequelize');

// Get store owner dashboard
const getDashboard = async (req, res) => {
    try {
        const userId = req.user.id;
        const storeId = req.user.storeId;

        // Get store details
        const store = await Store.findOne({
            where: { id: storeId, owner_id: userId },
            attributes: ['id', 'name', 'email', 'address']
        });

        if (!store) {
            return res.status(404).json({ success: false, message: 'Store not found' });
        }

        // Get average rating and total ratings
        const ratingStats = await Rating.findAll({
            where: { store_id: storeId },
            attributes: [
                [fn('COALESCE', fn('AVG', col('rating')), 0), 'averageRating'],
                [fn('COUNT', col('*')), 'totalRatings']
            ],
            raw: true
        });

        // Get users who rated
        const ratings = await Rating.findAll({
            where: { store_id: storeId },
            include: [
                {
                    model: User,
                    attributes: ['id', 'name', 'email']
                }
            ],
            attributes: ['rating']
        });

        const ratedUsers = ratings.map(r => ({
            id: r.User ? r.User.id : null,
            name: r.User ? r.User.name : 'Unknown User',
            email: r.User ? r.User.email : 'N/A',
            rating: r.rating
        }));

        res.status(200).json({
            success: true,
            data: {
                store,
                averageRating: ratingStats[0]?.averageRating || 0,
                totalRatings: ratingStats[0]?.totalRatings || 0,
                ratedUsers
            }
        });
    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

module.exports = {
    getDashboard
};
