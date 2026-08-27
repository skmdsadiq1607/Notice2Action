import express from 'express';
import { analyzeNotice } from '../controllers/analyzeController.js';
import { analyzeRateLimiter } from '../middleware/rateLimiter.js';
import { upload } from '../middleware/upload.js';
import { sampleNotices } from '../data/sampleNotices.js';
import { isDbConnected } from '../config/db.js';

const router = express.Router();

// POST /api/analyze - Rate limited, supports text JSON or multipart file upload
router.post('/analyze', analyzeRateLimiter, upload.single('file'), analyzeNotice);

// GET /api/samples - Lightweight endpoint to fetch preloaded sample notices
router.get('/samples', (req, res) => {
  const samples = sampleNotices.map(({ id, title, category, rawText, analysis }) => ({
    id,
    title,
    category,
    rawText,
    analysis
  }));
  res.json(samples);
});

// GET /api/health - Health check and system status
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    database: isDbConnected() ? 'connected' : 'disconnected (memory mode)',
    anthropicConfigured: Boolean(process.env.ANTHROPIC_API_KEY)
  });
});

export default router;
