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
    expect(screen.getByText(/Alejandro Taboada Sánchez/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /BYRON PINEDA/i })).toBeInTheDocument();
    expect(screen.getByText(/FULL STACK & CÓDIGO EN VIDEO/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explorar Proyectos/i })).toHaveAttribute('href', '#proyectos');
    expect(screen.getByText(/03 \/ LENGUAJES Y HERRAMIENTAS/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Abrir 27 videos técnicos/i })).toHaveAttribute('href', '#tecnologias');
  });

  it('mounts HeroVideoStage with WebP poster, persistent controls after pause, and mute toggle', async () => {
    const playMock = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
    const pauseMock = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});

    const { container } = render(<HeroVideoStage />);
    const video = container.querySelector('video');
    expect(video).toBeTruthy();
    expect(video.getAttribute('poster')).toBe('/videos/presentacion-poster-v9.webp');

    const source = container.querySelector('video source');
    expect(source?.getAttribute('src')).toBe('/videos/presentacion-byron-v10.mp4');

    const playBtn = screen.getByRole('button', { name: /Reproducir presentación en video/i });
    await act(async () => {
      fireEvent.click(playBtn);
    });
    expect(playMock).toHaveBeenCalled();
    expect(video).toHaveAttribute('controls');

    // Simulate user pausing via native scrub/pause: native controls must persist!
    act(() => {
      fireEvent.pause(video);
    });
    expect(video).toHaveAttribute('controls');

    // Toggle audio mute button on idle/initial poster
    const { container: c2 } = render(<HeroVideoStage />);
    const muteBtn = screen.getAllByRole('button', { name: /Silenciar audio/i })[0];
    fireEvent.click(muteBtn);
    expect(c2.querySelector('video').muted).toBe(true);

    playMock.mockRestore();
    pauseMock.mockRestore();
  });
});
