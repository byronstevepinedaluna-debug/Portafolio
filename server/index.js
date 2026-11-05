import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 80;
const HOST = '0.0.0.0';

// Configurar trust proxy para Render (obtener la IP real del cliente)
app.set('trust proxy', 1);

// Middleware para parsear JSON
app.use(express.json());

// Servir Frontend Estático y SPA
const distPath = path.join(__dirname, '..', 'dist');

// Servir archivos estáticos generados por Vite
app.use(express.static(distPath));

// Redirigir cualquier otra petición a index.html (SPA routing compatible con Express 5)
app.use((req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Iniciar servidor
app.listen(PORT, HOST, () => {
  console.log(`[INFO] Servidor corriendo exitosamente en http://${HOST}:${PORT}`);
});
