import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import TechLab from '../pages/TechLab';
import * as reducedMotionHook from '../hooks/usePrefersReducedMotion';

vi.mock('@remotion/player', () => ({
  Player: ({ component: Comp, inputProps, durationInFrames }) => (
    <div data-testid="mock-remotion-player" data-frames={durationInFrames}>
      <Comp {...inputProps} />
    </div>
  ),
}));

vi.mock('remotion', async () => {
  const actual = await vi.importActual('remotion');
  return {
    ...actual,
    useCurrentFrame: () => 45,
    useVideoConfig: () => ({ fps: 30, durationInFrames: 360, width: 1280, height: 720 }),
    Audio: ({ src }) => <audio data-testid="remotion-audio" src={src} />,
  };
});

describe('Live @remotion/player Interactive Tech Lab & Connection Matrix', () => {
  it('renders ARIA tablist, Gemini IA explainer, and interactive connection table linking languages to real uses', async () => {
    const onSelectProjectTech = vi.fn();
    render(<TechLab onSelectProjectTech={onSelectProjectTech} />);

    const mockPlayer = await screen.findByTestId('mock-remotion-player');
    expect(mockPlayer).toBeInTheDocument();

    const langTab = screen.getByRole('tab', { name: /Lenguajes/i });
    expect(langTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: /^Java$/i })).toBeInTheDocument();
    expect(screen.getByText('Para qué sirve')).toBeInTheDocument();
    expect(screen.getByText('Cuándo usarlo')).toBeInTheDocument();
    expect(screen.getByText('Lo que Byron domina')).toBeInTheDocument();

    // Connection table connects languages + Gemini IA + video tools with usable systems
    const matrixTable = screen.getByRole('table', { name: /Tabla de conexiones tecnológicas/i });
    expect(matrixTable).toBeInTheDocument();
    expect(within(matrixTable).getAllByText(/Gemini IA/i).length).toBeGreaterThanOrEqual(2);
    expect(within(matrixTable).getAllByText(/FFmpeg/i).length).toBeGreaterThanOrEqual(2);
    expect(within(matrixTable).getAllByText(/Edge-TTS/i).length).toBeGreaterThanOrEqual(2);
    expect(within(matrixTable).getAllByText(/Whisper Sync/i).length).toBeGreaterThanOrEqual(2);
    expect(within(matrixTable).getByText(/Asistentes inteligentes para aplicaciones web/i)).toBeInTheDocument();

    // Clicking Gemini IA row inside the table switches the active Remotion video & sheet
    const geminiBtnsInTable = within(matrixTable).getAllByRole('button', { name: /^Gemini IA$/i });
    fireEvent.click(geminiBtnsInTable[geminiBtnsInTable.length - 1]);
    expect(screen.getByRole('heading', { name: /^Gemini IA$/i })).toBeInTheDocument();

    // Switch back to Lenguajes and select Python -> MotoGarage
    fireEvent.click(langTab);
    fireEvent.click(screen.getAllByRole('button', { name: /^Python$/i })[0]);
    expect(screen.getByRole('heading', { name: /^Python$/i })).toBeInTheDocument();

    const motoLink = screen.getAllByRole('link', { name: /MotoGarage/i })[0];
    fireEvent.click(motoLink);
    expect(onSelectProjectTech).toHaveBeenCalledWith('python', 'motogarage');

    const categoryDevOps = screen.getByRole('tab', { name: /DevOps, IA & Video/i });
    fireEvent.click(categoryDevOps);
    expect(categoryDevOps).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByRole('button', { name: /Gemini IA/i }).length).toBeGreaterThanOrEqual(1);
  });

  it('degrades gracefully to audio + accented transcript when prefers-reduced-motion is true', () => {
    const spy = vi.spyOn(reducedMotionHook, 'usePrefersReducedMotion').mockReturnValue(true);
    const { container } = render(<TechLab onSelectProjectTech={vi.fn()} />);
    const audioEl = container.querySelector('audio');
    expect(audioEl).toHaveAttribute('src', '/audio/tech/java.mp3');
    expect(audioEl.parentElement.textContent).toMatch(/programación orientada a objetos/i);
    spy.mockRestore();
  });
});
