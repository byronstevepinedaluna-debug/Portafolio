import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STATIC_ASSET_PREFIXES = ['/assets/', '/audio/', '/videos/', '/fonts/'];

export function createApp(customDistPath) {
  const app = express();
  const distPath = customDistPath || path.join(__dirname, '..', 'dist');

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(
    '/videos',
    express.static(path.join(distPath, 'videos'), {
      maxAge: 0,
      setHeaders: (res) => {
        res.setHeader('Cache-Control', 'no-cache');
      },
    })
  );

  app.use(express.static(distPath, { maxAge: '1d' }));

  // Solo redirigir rutas GET de navegación SPA hacia index.html;
  // peticiones no-GET o archivos estáticos inexistentes devuelven 404 real.
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return next();
    }
    const isAssetRequest =
      STATIC_ASSET_PREFIXES.some((prefix) => req.path.startsWith(prefix)) ||
      Boolean(path.extname(req.path));
    if (isAssetRequest) {
      return next();
    }
    return res.sendFile('index.html', { root: distPath });
  });

  app.use((req, res) => {
    res.status(404).type('text/plain').send('Recurso no encontrado');
  });

  return app;
}

const isDirectEntry =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === __filename;

if (isDirectEntry) {
  const PORT = process.env.PORT || 80;
  const HOST = '0.0.0.0';
  const app = createApp();
  app.listen(PORT, HOST, () => {
    console.log(`[INFO] Servidor corriendo exitosamente en http://${HOST}:${PORT}`);
  });
}
