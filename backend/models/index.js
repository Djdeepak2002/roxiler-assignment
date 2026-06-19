const sequelize = require('../config/sequelize');
const User = require('./User');
const Store = require('./Store');
const Rating = require('./Rating');

// Define relationships
Store.belongsTo(User, { as: 'owner', foreignKey: 'owner_id' });
User.hasMany(Store, { foreignKey: 'owner_id' });

Rating.belongsTo(User, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Rating.belongsTo(Store, { foreignKey: 'store_id', onDelete: 'CASCADE' });
User.hasMany(Rating, { foreignKey: 'user_id' });
Store.hasMany(Rating, { foreignKey: 'store_id' });

module.exports = {
    sequelize,
    User,
    Store,
    Rating
};
