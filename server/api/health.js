import { Router } from 'express';
import { resolveProvider } from '../lib/llm/index.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'hardik-portfolio-agent',
    provider: resolveProvider(),
    timestamp: new Date().toISOString(),
  });
});

export default router;
