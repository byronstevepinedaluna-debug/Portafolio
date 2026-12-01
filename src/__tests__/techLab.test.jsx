import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import TechLab from '../pages/TechLab';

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
  it('renders category tabs, defaults to Java explainer in Spanish, and switches items cleanly', async () => {
    const onSelectProjectTech = vi.fn();
    render(<TechLab onSelectProjectTech={onSelectProjectTech} />);

    const mockPlayer = await screen.findByTestId('mock-remotion-player');
    expect(mockPlayer).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /Lenguajes/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Frontend & XR/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Backend & ERP/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Datos & Seguridad/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /DevOps & Video/i })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: /^Java$/i })).toBeInTheDocument();
    expect(screen.getByText('Para qué sirve')).toBeInTheDocument();
    expect(screen.getByText('Cuándo usarlo')).toBeInTheDocument();
    expect(screen.getByText('Lo que Byron domina')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Python/i }));
    expect(screen.getByRole('heading', { name: /^Python$/i })).toBeInTheDocument();
    expect(screen.getAllByText(/MotoGarage/i).length).toBeGreaterThanOrEqual(1);

    const categoryDevOps = screen.getByRole('button', { name: /DevOps & Video/i });
    fireEvent.click(categoryDevOps);
    expect(screen.getByRole('button', { name: /Docker/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Remotion & Video/i })).toBeInTheDocument();
  });
});
