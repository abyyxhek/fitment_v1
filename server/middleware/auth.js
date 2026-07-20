import jwt from 'jsonwebtoken';

/**
 * Protects routes: reads the Bearer token, verifies it, and attaches
 * `req.userId` for downstream handlers. Responds 401 on failure.
 */
export default function auth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ error: 'Authentication required. Provide a Bearer token.' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error('JWT_SECRET is not configured.');
      return res.status(500).json({ error: 'Server authentication misconfiguration.' });
    }

    const payload = jwt.verify(token, secret);
    req.userId = payload.sub;
    return next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Session expired. Please log in again.' });
    }
    return res.status(401).json({ error: 'Invalid or malformed token.' });
  }
}
