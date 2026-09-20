import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import authRoutes from './routes/authRoutes';
import translateRoutes from './routes/translateRoutes';
import historyRoutes from './routes/historyRoutes';
import ocrRoutes from './routes/ocrRoutes';
import voiceRoutes from './routes/voiceRoutes';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect Database
connectDB();

// Allowed Origins for CORS
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173'
];

if (process.env.FRONTEND_URL) {
  process.env.FRONTEND_URL.split(',').forEach((url) => {
    const trimmed = url.trim().replace(/\/$/, '');
    if (trimmed && !allowedOrigins.includes(trimmed)) {
      allowedOrigins.push(trimmed);
    }
  });
}

// Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/$/, '');
      if (allowedOrigins.includes(cleanOrigin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy: Origin ${origin} not allowed`));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);
app.use(express.json({ limit: '50mb' }));

// Health Check Endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'Translify Express MVC Backend API',
    timestamp: new Date(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// REST API Routers
app.use('/api/auth', authRoutes);
app.use('/api/translate', translateRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/ocr', ocrRoutes);
app.use('/api/voice', voiceRoutes);

// AI Smart Tools direct route alias
app.use('/api/ai-tool', translateRoutes);

// Real User Stats API (initially 0 for clean accounts)
app.get('/api/user/stats', (req: Request, res: Response) => {
  res.json({
    wordsTranslated: 0,
    imagesProcessed: 0,
    voiceMinutes: 0,
    documentsProcessed: 0,
    favoriteLanguages: [],
    usageHistory: []
  });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Translify Express MVC Backend listening on port ${PORT}`);
});