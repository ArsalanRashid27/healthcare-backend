const express = require('express');
const dotenv = require('dotenv');

// 👇 Correctly import the connectDB function
const { connectDB } = require('./config/database');

dotenv.config();

// ✅ Connect to the database when the app starts
connectDB();

const app = express();
app.use(express.json());

// Default route
app.get('/', (req, res) => {
  res.send('Healthcare Backend Running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});