import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import analyzeRouter from './routes/analyze.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Trust proxy for rate limiting behind reverse proxies/Vercel/Render
app.set('trust proxy', 1);

// Middleware
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Request logging (clean console output)
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// API Routes
app.use('/api', analyzeRouter);

// Root fallback
app.get('/', (req, res) => {
  res.json({
    name: 'Notice2Action API',
    version: '1.0.0',
    description: 'Transform formal notices into summaries, deadlines, eligibility & actionable checklists',
    endpoints: {
      analyze: 'POST /api/analyze',
      samples: 'GET /api/samples',
      health: 'GET /api/health'
    }
  });
});

// 404 Handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Centralized error handler
app.use(errorHandler);

// Start server and initialize optional database
async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(` Notice2Action Backend running on port ${PORT}`);
    console.log(` Health Check: http://localhost:${PORT}/api/health`);
    console.log(` API Endpoint: POST http://localhost:${PORT}/api/analyze`);
    console.log(`========================================`);
  });
}

startServer();
