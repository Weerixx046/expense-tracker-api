require('dotenv').config();
const express = require('express');
const app = express();
const pool = require('./config/db');
app.use(express.json()); // แปลง JSON จาก Request Body

const transactionRoute = require('./routes/transactionRoutes')
app.use('/api/transactions',transactionRoute);

const categoryRoute = require('./routes/categoryRoutes')
app.use('/api/categories',categoryRoute);

const authRoutes = require('./routes/authRoutes')
app.use('/api/auth',authRoutes);


// Health Check Endpoint
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

module.exports = app;