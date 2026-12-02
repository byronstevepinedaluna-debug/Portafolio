import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CHAPTERS } from '../data/chapters';
import Navbar from '../components/Navbar';
import ChapterRail from '../components/ChapterRail';

describe('Chapter polarity & phase-based navigation architecture', () => {
  it('defines 6 chapters where only trayectoria uses light polarity', () => {
    expect(CHAPTERS.map((c) => c.id)).toEqual([
      'inicio',
      'sobre-mi',
      'tecnologias',
      'trayectoria',
      'proyectos',
      'contacto',
    ]);
    const lightChapters = CHAPTERS.filter((c) => c.polarity === 'light').map((c) => c.id);
    expect(lightChapters).toEqual(['trayectoria']);
  });

  it('renders Navbar with 6 chapter links including Contacto and adapts polarity for trayectoria', () => {
    const { rerender } = render(<Navbar activeChapterId="inicio" polarity="dark" />);
    expect(screen.queryByRole('button', { name: /toggle dark mode/i })).not.toBeInTheDocument();
    expect(screen.getByRole('navigation')).toHaveAttribute('data-polarity', 'dark');

    expect(screen.getByRole('link', { name: /inicio/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /sobre mí/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /stack/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /kinal/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /proyectos/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /contacto/i })).toBeInTheDocument();

    rerender(<Navbar activeChapterId="trayectoria" polarity="light" />);
    expect(screen.getByRole('navigation')).toHaveAttribute('data-polarity', 'light');
  });

  it('renders ChapterRail with 01-06 entries and light-mode contrast on trayectoria', () => {
    const onSelect = vi.fn();
    render(
      <ChapterRail
        chapters={CHAPTERS}
        activeChapterId="trayectoria"
        polarity="light"
        onSelect={onSelect}
      />
    );
    const rail = screen.getByRole('navigation', { name: /capítulos/i });
    expect(rail).toHaveAttribute('data-polarity', 'light');
    expect(screen.getByRole('button', { name: /04/i })).toHaveAttribute('aria-current', 'true');
  });
});
