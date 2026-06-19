const jwt = require('jsonwebtoken');
const { User } = require('../config/database');
const { validatePassword, validateEmail, validateName, validateAddress } = require('../utils/validators');

// Register - Only for normal users
const register = async (req, res) => {
    try {
        const { name, email, address, password } = req.body;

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

        // Check if user exists
        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Email already registered' });
        }

        // Create user (password hashing handled by model hook)
        await User.create({
            name,
            email,
            password,
            address,
            role: 'normal_user'
        });

        res.status(201).json({ success: true, message: 'User registered successfully' });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

// Login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required' });
        }

        // Find user
        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        // Compare password
        const isPasswordValid = await user.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role, storeId: user.store_id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE }
        );

        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                storeId: user.store_id
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

// Change password
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const userId = req.user.id;

        if (!validatePassword(newPassword)) {
            return res.status(400).json({ success: false, message: 'Password must be 8-16 characters with at least one uppercase letter and one special character' });
        }

        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Verify current password
        const isPasswordValid = await user.comparePassword(currentPassword);

        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: 'Current password is incorrect' });
        }

        // Update password
        user.password = newPassword;
        await user.save();

        res.status(200).json({ success: true, message: 'Password changed successfully' });
    } catch (error) {
        console.error('Change password error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

module.exports = { register, login, changePassword };
