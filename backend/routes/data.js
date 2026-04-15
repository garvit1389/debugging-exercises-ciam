// Protected API routes

const authMiddleware = require('../middleware/auth');

function setupDataRoutes(app) {
  // Protected endpoint - requires valid token
  app.get('/api/data', authMiddleware, (req, res) => {
    console.log(`[API] Data request from user: ${req.user.email}`);

    // Return some mock data
    const data = [
      '📊 Dashboard Metrics',
      '💰 Revenue: $125,000',
      '👥 Users: 5,234 active',
      '⚡ Performance: 99.9% uptime',
      '🐛 Bugs Fixed: 4 (after debugging!)'
    ];

    res.json(data);
  });

  // Health check endpoint (no auth required)
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    });
  });
}

module.exports = setupDataRoutes;
