const { sequelize, User, Store, Rating } = require('../models');

// Initialize database and sync models
const initializeDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established');

    // Sync models with database
    // await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    await sequelize.sync();
    console.log('Database models synchronized');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

module.exports = { sequelize, User, Store, Rating, initializeDatabase };
