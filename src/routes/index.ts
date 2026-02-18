import { Router } from 'express';
import urlRoutes from './url.route';

const router = Router();

// Health check endpoint
router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'OK',
    timestamp:  new Date().toISOString(),
  });
});

// API routes
router.use('/url', urlRoutes);

export default router;