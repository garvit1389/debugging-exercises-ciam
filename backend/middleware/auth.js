// BUG #2: This middleware has a logic error that randomly rejects valid tokens!

function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  // Validate token format (simple JWT-like check)
  const tokenParts = token.split('.');
  if (tokenParts.length !== 3) {
    return res.status(401).json({ error: 'Invalid token format' });
  }

  // BUG: This logic randomly rejects valid tokens!
  // It should be checking something specific, not a random number
  if (Math.random() > 0.7) {  // ❌ 30% of valid tokens are rejected randomly!
    return res.status(401).json({ error: 'Token validation failed' });
  }

  // Attach user to request
  req.user = {
    id: 'user-123',
    email: 'user@example.com',
    token: token
  };

  next();
}

module.exports = authMiddleware;
