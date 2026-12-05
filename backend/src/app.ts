import express from 'express';
import cors from 'cors';
import { healthRouter } from './routes/health';
import { shuttlesRouter } from './routes/shuttles';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/api', healthRouter);
  app.use('/api', shuttlesRouter);

  return app;
}
