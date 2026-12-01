import { render, screen, fireEvent } from '@testing-library/react';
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

describe('Live @remotion/player Interactive Tech Lab', () => {
  it('renders accessible ARIA tablist, switches categories/items, and fires formatted project navigation', async () => {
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

    fireEvent.click(screen.getByRole('button', { name: /Python/i }));
    expect(screen.getByRole('heading', { name: /^Python$/i })).toBeInTheDocument();

    const motoLink = screen.getByRole('link', { name: /MotoGarage/i });
    fireEvent.click(motoLink);
    expect(onSelectProjectTech).toHaveBeenCalledWith('python', 'motogarage');

    const categoryDevOps = screen.getByRole('tab', { name: /DevOps & Video/i });
    fireEvent.click(categoryDevOps);
    expect(categoryDevOps).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { name: /Git & GitHub/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Docker/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Remotion & Video/i })).toBeInTheDocument();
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
