import express from 'express';
import helmet from 'helmet';
import mongoose from 'mongoose';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import contentRoutes from './routes/contentRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

// Configure middleware before registering API and frontend routes.
const app = express();
app.disable('x-powered-by');
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: { connectSrc: ["'self'", 'https://api.web3forms.com'] },
    },
  }),
);
app.use(express.json({ limit: '16kb' }));
app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res
    .status(connected ? 200 : 503)
    .json({ status: connected ? 'ok' : 'database unavailable' });
});
app.use('/api', contentRoutes);
app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found' }));
// The production server also serves the compiled React website.
if (process.env.NODE_ENV === 'production') {
  const dist = fileURLToPath(new URL('../../client/dist/', import.meta.url));
  app.use(express.static(dist));
  app.get('/{*path}', (req, res) => res.sendFile(path.join(dist, 'index.html')));
}
app.use(errorHandler);
export default app;
