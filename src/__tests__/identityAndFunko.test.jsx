import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import IdentitySection from '../pages/IdentitySection';
import ProfesorFunkoAvatar from '../components/ProfesorFunkoAvatar';

describe('Open-canvas Identity & interactive Profesor Funko guide', () => {
  it('displays updated Kinal graduation profile, verified metadata, and 6 numbered soft skills without cards', () => {
    render(<IdentitySection />);

    expect(screen.getAllByText(/Byron Steve Pineda Luna/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/18 años/i)).toBeInTheDocument();
    expect(screen.getByText(/\+502 3698 9854/)).toBeInTheDocument();
    expect(screen.getByText(/byronstevepinedaluna@gmail\.com/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Graduado de Perito en Computación/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/noviembre de 2026/i).length).toBeGreaterThanOrEqual(1);

    for (const skill of [
      'Responsabilidad',
      'Puntualidad',
      'Trabajo en Equipo',
      'Resolución de Problemas',
      'Aprendizaje Rápido',
      'Proactividad',
    ]) {
      expect(screen.getByText(skill)).toBeInTheDocument();
    }
  });

  it('adapts ProfesorFunkoAvatar pose and message per active chapter polarity', () => {
    const { rerender } = render(
      <ProfesorFunkoAvatar activeChapterId="tecnologias" polarity="dark" />
    );

    const avatar = screen.getByTestId('profesor-funko-avatar');
    expect(avatar).toHaveAttribute('data-pose', 'idea');
    expect(avatar).toHaveAttribute('data-polarity', 'dark');
    expect(screen.getByText(/video explicativo/i)).toBeInTheDocument();

    rerender(<ProfesorFunkoAvatar activeChapterId="trayectoria" polarity="light" />);
    expect(avatar).toHaveAttribute('data-pose', 'pointer');
    expect(avatar).toHaveAttribute('data-polarity', 'light');
    expect(screen.getByText(/noviembre de 2026/i)).toBeInTheDocument();

    const hideBtn = screen.getByRole('button', { name: /Ocultar guía/i });
    fireEvent.click(hideBtn);
    expect(screen.queryByText(/noviembre de 2026/i)).not.toBeInTheDocument();
  });
});
