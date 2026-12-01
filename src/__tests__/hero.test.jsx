import { act, render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Home from '../pages/Home';
import HeroVideoStage from '../components/HeroVideoStage';

describe('Architectural Blueprint Hero and Diagonal Portrait', () => {
  it('renders non-circular diagonal graduation portrait, Taboada tribute, and bottom stack strip', () => {
    render(<Home />);

    const portrait = screen.getByRole('img', { name: /Byron.*Kinal/i });
    expect(portrait.className).not.toContain('rounded-full');
    expect(portrait.closest('.clip-portrait-diagonal') || portrait).toHaveClass('clip-portrait-diagonal');

    expect(screen.getByText(/Si puedes imaginarlo, puedes programarlo/i)).toBeInTheDocument();
    expect(screen.getByText(/Alejandro Taboada/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /BYRON PINEDA/i })).toBeInTheDocument();
    expect(screen.getByText(/FULL STACK Y CÓDIGO EN VIDEO/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explorar Proyectos/i })).toHaveAttribute('href', '#proyectos');
    expect(screen.getByText(/03 \/ LENGUAJES Y HERRAMIENTAS/i)).toBeInTheDocument();
  });

  it('mounts HeroVideoStage pointing to the 16:9 Remotion MP4 and poster with Spanish controls', async () => {
    const playMock = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
    const pauseMock = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});

    const { container } = render(<HeroVideoStage />);
    const video = container.querySelector('video');
    expect(video).toBeTruthy();
    expect(video.getAttribute('poster')).toBe('/videos/presentacion-poster.png');

    const source = container.querySelector('video source');
    expect(source?.getAttribute('src')).toBe('/videos/presentacion-byron.mp4');

    const toggleBtn = screen.getByRole('button', { name: /Reproducir presentación en video/i });
    await act(async () => {
      fireEvent.click(toggleBtn);
    });
    expect(playMock).toHaveBeenCalled();

    playMock.mockRestore();
    pauseMock.mockRestore();
  });
});
