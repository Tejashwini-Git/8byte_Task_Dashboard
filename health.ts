
import { Router, Request, Response } from 'express';
import { cacheManager } from '../utils/cache.js';

const router = Router();


router.get('/health', (_req: Request, res: Response) => {
  const stats = cacheManager.getStats();

  res.json({
    status: 'ok',
    timestamp: Date.now(),
    cache: stats,
  });
});


router.get('/cache-stats', (_req: Request, res: Response) => {
  const stats = cacheManager.getStats();

  res.json({
    success: true,
    data: stats,
    timestamp: Date.now(),
  });
});

export default router;
