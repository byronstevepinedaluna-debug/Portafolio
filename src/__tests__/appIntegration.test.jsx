import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import { createApp } from '../../server/index.js';

vi.mock('@remotion/player', () => ({
  Player: () => <div data-testid="app-remotion-player" />,
}));

describe('End-to-end App chapter integration and Express 5 routing', () => {
  it('connects TechLab project link directly to filtered Projects showcase and renders all chapters', async () => {
    const { container } = render(<App />);

    await screen.findByTestId('app-remotion-player');
    expect(screen.getByRole('heading', { level: 1, name: /BYRON PINEDA/i })).toBeInTheDocument();
    expect(document.getElementById('trayectoria')).toHaveAttribute('data-polarity', 'light');
    expect(screen.getAllByTestId('project-entry')).toHaveLength(7);
    expect(container.textContent).not.toMatch(/Disponible|Primer empleo|Prácticas supervisadas|Freelance/i);

    // Trigger Python -> MotoGarage link from TechLab into Projects
    fireEvent.click(screen.getAllByRole('button', { name: /^Python$/i })[0]);
    fireEvent.click(screen.getAllByRole('link', { name: /MotoGarage/i })[0]);

    expect(screen.getByRole('button', { name: /Filtro Stack: python/i })).toBeInTheDocument();
    expect(screen.getAllByTestId('project-entry')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: /MotoGarage/i })).toBeInTheDocument();
  });

  it('serves SPA fallback on HTML GET routes and returns 404 for missing assets or non-GET requests', async () => {
    const tmpDist = fs.mkdtempSync(path.join(os.tmpdir(), 'portafolio-dist-'));
    fs.writeFileSync(path.join(tmpDist, 'index.html'), '<!doctype html><html><body>SPA OK</body></html>');
    const app = createApp(tmpDist);
    const server = http.createServer(app);

    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const port = server.address().port;

    try {
      const spaRes = await fetch(`http://127.0.0.1:${port}/ruta-spa`);
      expect(spaRes.status).toBe(200);
      expect(await spaRes.text()).toContain('SPA OK');

      const missingAsset = await fetch(`http://127.0.0.1:${port}/assets/inexistente.js`);
      expect(missingAsset.status).toBe(404);

      const postRes = await fetch(`http://127.0.0.1:${port}/ruta-spa`, { method: 'POST' });
      expect(postRes.status).toBe(404);
    } finally {
      await new Promise((resolve) => server.close(resolve));
      fs.rmSync(tmpDist, { recursive: true, force: true });
    }
  });
});
