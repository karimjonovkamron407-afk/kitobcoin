import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import quizHandler from './api/quiz.js';
import telegramHandler from './api/telegram.js';
import mapsConfigHandler from './api/maps/config.js';
import districtPlacesHandler from './api/maps/district-places.js';
import geocodeHandler from './api/maps/geocode.js';
import reverseGeocodeHandler from './api/maps/reverse-geocode.js';
import searchPlacesHandler from './api/maps/search-places.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function wrapHandler(fn: (req: Request, res: Response) => Promise<unknown> | unknown) {
  return async (req: Request, res: Response) => {
    try {
      await fn(req, res);
    } catch (err) {
      if (!res.headersSent) {
        res.status(500).json({ error: err instanceof Error ? err.message : 'Server error' });
      }
    }
  };
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '6mb' }));
  app.use(express.urlencoded({ extended: true, limit: '6mb' }));

  app.all('/api/quiz', wrapHandler(quizHandler));
  app.all('/api/telegram', wrapHandler(telegramHandler));
  app.all('/api/maps/config', wrapHandler(mapsConfigHandler));
  app.all('/api/maps/district-places', wrapHandler(districtPlacesHandler));
  app.all('/api/maps/geocode', wrapHandler(geocodeHandler));
  app.all('/api/maps/reverse-geocode', wrapHandler(reverseGeocodeHandler));
  app.all('/api/maps/search-places', wrapHandler(searchPlacesHandler));

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KitobCoin server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
