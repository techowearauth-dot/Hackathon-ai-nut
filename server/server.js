import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import connectDB from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import logRoutes from './routes/logRoutes.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// =======================
// Middleware
// =======================
app.use(helmet()); // Security headers
app.use(cors()); // Allow Cross-Origin requests
app.use(express.json()); // Parse JSON body

// =======================
// Routes
// =======================
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/logs', logRoutes);

// Basic health check route
app.get('/', (req, res) => {
  res.send('FitVibe AI API is running...');
});

// =======================
// Global Error Handler
// =======================
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

// =======================
// Server Initialization
// =======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
