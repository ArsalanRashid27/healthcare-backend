const { Sequelize } = require('sequelize');

// .env file se variables load karne ke liye
require('dotenv').config();

// -- DEBUGGING START --
// Check karte hain ki Node.js .env file se aakhir padh kya raha hai
console.log("⚙️  Reading User from .env:", process.env.DB_USER);
console.log("⚙️  Reading Password from .env:", process.env.DB_PASSWORD);
// -- DEBUGGING END --


// Sequelize instance ko configure karna
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    port: process.env.DB_PORT,
    // Optional: connection logs ko band karne ke liye
    logging: false
  }
);

// Database connection ko test karne ke liye function
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection has been established successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
  }
};

// sequelize instance aur connectDB function, dono ko export karna
module.exports = { sequelize, connectDB };