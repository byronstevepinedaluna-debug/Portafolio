import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { act, render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import { createApp } from '../../server/index.js';

vi.mock('@remotion/player', () => ({
  Player: () => <div data-testid="app-remotion-player" />,
}));

describe('End-to-end App chapter phase navigation, Contact Composer, and Express 5 routing', () => {
  it('navigates phase by phase with buttons without long scrolling, links TechLab to Projects, and renders interactive Contacto', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    const { container } = render(<App />);

    // Starts focused on Chapter 01 (no stacked long-scroll chapters mounted simultaneously)
    expect(screen.getByRole('heading', { level: 1, name: /BYRON PINEDA/i })).toBeInTheDocument();
    expect(document.getElementById('trayectoria')).toBeNull();
    expect(container.textContent).not.toMatch(/Disponible|Primer empleo|Prácticas supervisadas|Freelance/i);

    // Phase Stepper advances cleanly through phases
    fireEvent.click(screen.getByRole('button', { name: /Siguiente: 02 Sobre Mí/i }));
    expect(document.getElementById('sobre-mi')).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Disponible|Primer empleo|Prácticas supervisadas|Freelance/i);

    // Jump to Chapter 04 Kinal and check light polarity
    fireEvent.click(screen.getByRole('link', { name: /04 · Kinal/i }));
    expect(document.getElementById('trayectoria')).toHaveAttribute('data-polarity', 'light');

    // Jump to Chapter 03 TechLab, wait for mocked player, switch to Python -> MotoGarage
    fireEvent.click(screen.getByRole('link', { name: /03 · Stack/i }));
    await screen.findByTestId('app-remotion-player');
    fireEvent.click(screen.getAllByRole('button', { name: /^Python$/i })[0]);
    fireEvent.click(screen.getAllByRole('link', { name: /MotoGarage/i })[0]);

    expect(document.getElementById('proyectos')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Filtro Stack: python/i })).toBeInTheDocument();
    expect(screen.getAllByTestId('project-entry')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: /MotoGarage/i })).toBeInTheDocument();

    // Jump to interactive Chapter 06 Contacto
    fireEvent.click(screen.getByRole('button', { name: /Siguiente: 06 Contacto/i }));
    expect(screen.getByRole('heading', { name: /CONECTEMOS DIRECTO/i })).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Disponible|Primer empleo|Prácticas supervisadas|Freelance/i);

    fireEvent.click(screen.getByRole('button', { name: /IA Gemini & Automatización/i }));
    fireEvent.change(screen.getByLabelText(/Tu nombre/i), { target: { value: 'Sofía' } });
    expect(screen.getByTestId('contact-preview')).toHaveTextContent(/Soy Sofía\./);
    expect(screen.getByTestId('contact-preview')).toHaveTextContent(/IA Gemini/i);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Copiar correo/i }));
    });
    expect(writeText).toHaveBeenCalledWith('byronstevepinedaluna@gmail.com');

    const waLink = screen.getByRole('link', { name: /Enviar por WhatsApp/i });
    expect(waLink.getAttribute('href')).toContain('https://wa.me/50236989854?text=');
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
