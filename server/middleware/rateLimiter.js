import rateLimit from 'express-rate-limit';

/**
 * Rate limiter for the LLM-backed /api/match endpoint.
 * Defaults (overridable via env):
 *   - window: 15 minutes
 *   - max: 10 requests per IP
 * This protects the Claude API quota from abuse.
 */
const windowMs = Number(process.env.MATCH_RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000;
const max = Number(process.env.MATCH_RATE_LIMIT_MAX) || 10;

const matchLimiter = rateLimit({
  windowMs,
  max,
  standardHeaders: true, // Return rate-limit info in `RateLimit-*` headers
  legacyHeaders: false,
  message: {
    error: 'Too many match requests. Please wait a few minutes before trying again.',
    retryAfterMs: windowMs,
  },
  // key on the user id when authenticated, else the IP
  keyGenerator: (req) => req.userId || req.ip,
});

export default matchLimiter;
