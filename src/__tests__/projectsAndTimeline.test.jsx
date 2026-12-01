import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PROJECTS } from '../data/projectsData';
import Timeline from '../components/Timeline';
import Projects from '../pages/Projects';

describe('Light-paper Kinal chronicle & 7-project showcase with SHOESKI', () => {
  it('defines all 7 verified projects including SHOESKI with real screenshots and GitHub URLs', () => {
    expect(PROJECTS).toHaveLength(7);
    const ids = PROJECTS.map((p) => p.id);
    expect(ids).toEqual([
      'kinalvr',
      'motogarage',
      'gastroflow',
      'nexusbank',
      'bloodlink',
      'expokinal',
      'shoeski',
    ]);

    const shoeski = PROJECTS.find((p) => p.id === 'shoeski');
    expect(shoeski.githubUrl).toBe('https://github.com/ByronKinal/ProyectoB3PaginaWeb');
    expect(shoeski.images.length).toBeGreaterThanOrEqual(4);
  });

  it('renders Timeline in light-paper polarity anchored on Graduado Noviembre 2026', () => {
    render(<Timeline />);

    const section = document.getElementById('trayectoria');
    expect(section).toHaveAttribute('data-polarity', 'light');
    expect(screen.getAllByText(/Graduado de Perito en Computación/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Noviembre 2026/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Sexto Perito/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Quinto Perito/i).length).toBeGreaterThanOrEqual(1);
  });

  it('filters unified project showcase across all 7 projects including SHOESKI without cards', () => {
    const onClearFilter = vi.fn();
    render(<Projects activeTechFilter="" onClearFilter={onClearFilter} />);

    expect(screen.getAllByTestId('project-entry')).toHaveLength(7);
    expect(screen.getByRole('heading', { name: /SHOESKI/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /KinalVR/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Python/i }));
    expect(screen.getAllByTestId('project-entry')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: /MotoGarage/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Todos \(7\)/i }));
    expect(screen.getAllByTestId('project-entry')).toHaveLength(7);
  });
});
