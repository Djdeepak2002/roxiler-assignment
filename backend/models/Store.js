const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Store = sequelize.define('Store', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    address: {
        type: DataTypes.STRING(400),
        allowNull: false,
        validate: {
            len: {
                args: [0, 400],
                msg: 'Address must not exceed 400 characters'
            }
        }
    },
    owner_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
}, {
    tableName: 'stores',
    timestamps: true,
    underscored: true
});

module.exports = Store;
