import express from 'express';
import cors from 'cors';
import { healthRouter } from './routes/health';
import { interchangeRouter } from './routes/interchange';
import { shuttlesRouter } from './routes/shuttles';
import { stationsRouter } from './routes/stations';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/api', healthRouter);
  app.use('/api', interchangeRouter);
  app.use('/api', shuttlesRouter);
  app.use('/api', stationsRouter);

  return app;
}
