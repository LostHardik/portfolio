import express from 'express';
import compression from 'compression';
import { applySecurity } from './middleware/security.js';
import chatRouter from './api/chat.js';
import healthRouter from './api/health.js';

const app = express();

app.set('trust proxy', 1);
applySecurity(app);
app.use(compression());
app.use(express.json({ limit: '64kb' }));

app.use('/api/health', healthRouter);
app.use('/api/chat', chatRouter);

export default app;
