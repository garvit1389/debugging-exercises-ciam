// Authentication routes with OAuth flow

const authConfig = require('../config/auth-config.json');

function setupAuthRoutes(app) {
  // Route 1: Redirect to Identity Provider
  app.get('/auth/login', (req, res) => {
    const params = new URLSearchParams({
      client_id: authConfig.client.id,
      redirect_uri: authConfig.redirectUri,
      response_type: 'code',
      scope: authConfig.scopes.join(' ')
    });

    // In a real app, this would be the actual identity provider
    const authUrl = `${authConfig.provider.authorizationEndpoint}?${params}`;
    console.log(`[AUTH] Redirecting to: ${authUrl}`);
    
    res.redirect(authUrl);
  });

  // Route 2: OAuth Callback (receives auth code)
  // BUG #3 SYMPTOM: This route is /auth/callback but config says /oauth/callback
  // So the OAuth provider can't redirect back here!
  app.get('/auth/callback', (req, res) => {
    const { code, error } = req.query;

    if (error) {
      console.error(`[AUTH] Error from provider: ${error}`);
      return res.redirect(`http://localhost:3000?error=${error}`);
    }

    if (!code) {
      return res.status(400).json({ error: 'No authorization code provided' });
    }

    // Simulate token exchange (in real app, would call token endpoint)
    const token = Buffer.from(`user-data-${Date.now()}`).toString('base64');
    console.log(`[AUTH] Generated token: ${token}`);

    // Store token and redirect to frontend
    res.redirect(`http://localhost:3000?token=${token}`);
  });

  // Route 3: Logout
  app.get('/auth/logout', (req, res) => {
    res.json({ message: 'Logged out successfully' });
  });
}

module.exports = setupAuthRoutes;
