// Main Express server

require('dotenv').config();
const express = require('express');
const corsMiddleware = require('./middleware/cors');
const setupAuthRoutes = require('./routes/auth');
const setupDataRoutes = require('./routes/data');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(corsMiddleware);

console.log('🚀 Backend server starting...');
console.log(`📍 Port: ${PORT}`);

// Routes
setupAuthRoutes(app);
setupDataRoutes(app);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Backend API is running', version: '1.0.0' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend API listening on http://localhost:${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
});
