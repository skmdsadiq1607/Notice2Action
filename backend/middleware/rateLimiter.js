import rateLimit from 'express-rate-limit';

/**
 * Server-side IP rate limiter for POST /api/analyze.
 * Limits each IP to ~5 requests per 15-minute window to protect LLM token budget.
 */
export const analyzeRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  standardHeaders: true, // Return standard RateLimit-* headers
  legacyHeaders: false, // Disable X-RateLimit-* headers
  message: {
    error: "Rate limit reached: You have exceeded the limit of 5 notice analyses per 15 minutes. Please wait before analyzing another notice, or test with our pre-loaded sample notices."
  },
  statusCode: 429,
  handler: (req, res, next, options) => {
    res.status(options.statusCode).json(options.message);
  }
});
