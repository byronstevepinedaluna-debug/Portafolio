import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PROJECTS } from '../data/projectsData';
import Timeline from '../components/Timeline';
import Projects from '../pages/Projects';

describe('Light-paper Kinal chronicle & 7-project showcase with SHOESKI', () => {
  it('defines all 7 verified projects including SHOESKI with real screenshots and GitHub URLs', () => {
    expect(PROJECTS).toHaveLength(7);
    expect(PROJECTS.map((p) => p.id)).toEqual([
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

  it('renders uncropped object-contain screenshots, switches captures, supports external stack filter & empty-state recovery', () => {
    const onClearFilter = vi.fn();
    const { rerender } = render(<Projects activeTechFilter="" onClearFilter={onClearFilter} />);

    expect(screen.getAllByTestId('project-entry')).toHaveLength(7);
    const firstImg = screen.getByRole('img', { name: /Captura 1 del proyecto KinalVR/i });
    expect(firstImg.className).toContain('object-contain');

    fireEvent.click(screen.getByRole('button', { name: /Ver captura 2 de KinalVR/i }));
    expect(screen.getByRole('img', { name: /Captura 2 del proyecto KinalVR/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Python/i }));
    expect(screen.getAllByTestId('project-entry')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: /MotoGarage/i })).toBeInTheDocument();
    const motoVideo = screen.getByLabelText(/Video demostrativo del proyecto MotoGarage/i);
    expect(motoVideo.querySelector('source')).toHaveAttribute('src', '/videos/motogarage-demo.mp4');
    fireEvent.click(screen.getByRole('button', { name: /Ver captura 1 de MotoGarage/i }));
    expect(screen.getByRole('img', { name: /Captura 1 del proyecto MotoGarage/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Ver video demo de MotoGarage/i }));
    expect(screen.getByLabelText(/Video demostrativo del proyecto MotoGarage/i)).toBeInTheDocument();

    rerender(<Projects activeTechFilter="unknown-tech" onClearFilter={onClearFilter} />);
    expect(screen.getByText(/No hay proyectos filtrados/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Ver todos \(7\)/i }));
    expect(onClearFilter).toHaveBeenCalled();
  });
});
