const { User, Store, Rating } = require('../config/database');
const { validatePassword, validateEmail, validateName, validateAddress } = require('../utils/validators');
const { Op, fn, col } = require('sequelize');

// Get dashboard statistics
const getDashboard = async (req, res) => {
    try {
        const totalUsers = await User.count({ where: { role: { [Op.ne]: 'admin' } } });
        const totalStores = await Store.count();
        const totalRatings = await Rating.count();

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalStores,
                totalRatings
            }
        });
    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

// Add new store
const addStore = async (req, res) => {
    try {
        const { name, email, address } = req.body;

        if (!name || !email || !address) {
            return res.status(400).json({ success: false, message: 'Name, email, and address are required' });
        }

        if (!validateEmail(email)) {
            return res.status(400).json({ success: false, message: 'Invalid email format' });
        }

        if (!validateAddress(address)) {
            return res.status(400).json({ success: false, message: 'Address must not exceed 400 characters' });
        }

        // Check if store exists
        const existingStore = await Store.findOne({ where: { email } });

        if (existingStore) {
            return res.status(400).json({ success: false, message: 'Store email already exists' });
        }

        // Create store
        const store = await Store.create({ name, email, address });

        res.status(201).json({ success: true, message: 'Store added successfully', storeId: store.id });
    } catch (error) {
        console.error('Add store error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

// Add new user (admin, normal user, or store owner)
const addUser = async (req, res) => {
    try {
        const { name, email, password, address, role, storeId } = req.body;

        // Validation
        if (!validateName(name)) {
            return res.status(400).json({ success: false, message: 'Name must be between 20-60 characters' });
        }

        if (!validateEmail(email)) {
            return res.status(400).json({ success: false, message: 'Invalid email format' });
        }

        if (!validateAddress(address)) {
            return res.status(400).json({ success: false, message: 'Address must not exceed 400 characters' });
        }

        if (!validatePassword(password)) {
            return res.status(400).json({ success: false, message: 'Password must be 8-16 characters with at least one uppercase letter and one special character' });
        }

        if (!['admin', 'normal_user', 'store_owner'].includes(role)) {
            return res.status(400).json({ success: false, message: 'Invalid role' });
        }

        if (role === 'store_owner' && !storeId) {
            return res.status(400).json({ success: false, message: 'Store assignment is required for store owners' });
        }

        // Check if user exists
        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Email already registered' });
        }

        // Create user (password hashing handled by model hook)
        const user = await User.create({
            name,
            email,
            password,
            address,
            role,
            store_id: role === 'store_owner' ? storeId : null
        });

        // Sync owner_id to store
        if (role === 'store_owner' && storeId) {
            const store = await Store.findByPk(storeId);
            if (store) {
                store.owner_id = user.id;
                await store.save();
            }
        }

        res.status(201).json({ success: true, message: 'User added successfully' });
    } catch (error) {
        console.error('Add user error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

// Get all stores with ratings
const getStores = async (req, res) => {
    try {
        const { search, sortBy = 'name', order = 'ASC', filter } = req.query;

        let where = {};
        if (search) {
            where = {
                [Op.or]: [
                    { name: { [Op.like]: `%${search}%` } },
                    { address: { [Op.like]: `%${search}%` } }
                ]
            };
        }

        if (filter) {
            try {
                const filterObj = JSON.parse(filter);
                if (filterObj.name) {
                    where.name = { [Op.like]: `%${filterObj.name}%` };
                }
                if (filterObj.email) {
                    where.email = { [Op.like]: `%${filterObj.email}%` };
                }
                if (filterObj.address) {
                    where.address = { [Op.like]: `%${filterObj.address}%` };
                }
            } catch (e) {
                // Invalid filter JSON, ignore
            }
        }

        const validSortFields = ['name', 'address', 'email', 'rating'];
        const validOrder = ['ASC', 'DESC'];
        const safeSortBy = validSortFields.includes(sortBy) ? sortBy : 'name';
        const safeOrder = validOrder.includes(order.toUpperCase()) ? order.toUpperCase() : 'ASC';

        const stores = await Store.findAll({
            where,
            include: [
                {
                    model: Rating,
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [fn('COALESCE', fn('AVG', col('Ratings.rating')), 0), 'rating']
                ]
            },
            group: ['Store.id'],
            order: safeSortBy === 'rating' ? [[fn('COALESCE', fn('AVG', col('Ratings.rating')), 0), safeOrder]] : [[safeSortBy, safeOrder]],
            subQuery: false,
            raw: true
        });

        res.status(200).json({ success: true, data: stores });
    } catch (error) {
        console.error('Get stores error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

// Get all users
const getUsers = async (req, res) => {
    try {
        const { search, sortBy = 'name', order = 'ASC', filter } = req.query;

        let where = { role: { [Op.in]: ['admin', 'normal_user', 'store_owner'] } };

        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } },
                { address: { [Op.like]: `%${search}%` } }
            ];
        }

        if (filter) {
            try {
                const filterObj = JSON.parse(filter);
                if (filterObj.name) {
                    where.name = { [Op.like]: `%${filterObj.name}%` };
                }
                if (filterObj.email) {
                    where.email = { [Op.like]: `%${filterObj.email}%` };
                }
                if (filterObj.address) {
                    where.address = { [Op.like]: `%${filterObj.address}%` };
                }
                if (filterObj.role) {
                    where.role = filterObj.role;
                }
            } catch (e) {
                // Invalid filter JSON, ignore
            }
        }

        const validSortFields = ['name', 'email', 'address', 'role'];
        const validOrder = ['ASC', 'DESC'];
        const safeSortBy = validSortFields.includes(sortBy) ? sortBy : 'name';
        const safeOrder = validOrder.includes(order.toUpperCase()) ? order.toUpperCase() : 'ASC';

        const users = await User.findAll({
            where,
            attributes: ['id', 'name', 'email', 'address', 'role'],
            order: [[safeSortBy, safeOrder]]
        });

        res.status(200).json({ success: true, data: users });
    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

// Get user details
const getUserDetails = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findByPk(userId, {
            attributes: ['id', 'name', 'email', 'address', 'role']
        });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        let storeRating = null;
        let storeName = null;
        if (user.role === 'store_owner') {
            const store = await Store.findOne({
                where: { owner_id: userId }
            });
            if (store) {
                storeName = store.name;
                const result = await Rating.findAll({
                    where: { store_id: store.id },
                    attributes: [[fn('COALESCE', fn('AVG', col('rating')), 0), 'average']],
                    raw: true
                });
                storeRating = result.length > 0 ? result[0].average : 0;
            } else {
                storeRating = 0;
            }
        }

        res.status(200).json({
            success: true,
            data: { ...user.toJSON(), storeRating, storeName }
        });
    } catch (error) {
        console.error('Get user details error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

module.exports = {
    getDashboard,
    addStore,
    addUser,
    getStores,
    getUsers,
    getUserDetails
};
