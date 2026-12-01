import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import IdentitySection from '../pages/IdentitySection';
import ProfesorFunkoAvatar from '../components/ProfesorFunkoAvatar';

describe('Open-canvas Identity & interactive Profesor Funko guide', () => {
  it('displays updated Kinal graduation profile, clickable phone/email, and expandable soft-skill proofs', () => {
    render(<IdentitySection />);

    expect(screen.getAllByText(/Byron Steve Pineda Luna/i).length).toBeGreaterThanOrEqual(1);
    const phoneLink = screen.getByRole('link', { name: /\+502 3698 9854/ });
    expect(phoneLink).toHaveAttribute('href', 'tel:+50236989854');
    expect(screen.getByRole('link', { name: /byronstevepinedaluna@gmail\.com/i })).toBeInTheDocument();

    for (const skill of [
      'Responsabilidad',
      'Puntualidad',
      'Trabajo en Equipo',
      'Resolución de Problemas',
      'Aprendizaje Rápido',
      'Proactividad',
      'Ingeniería con IA (Gemini)',
      'Producción de Video en Código',
    ]) {
      expect(screen.getByText(skill)).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole('button', { name: /Aprendizaje Rápido/i }));
    expect(screen.getByText(/27 videos técnicos programáticos/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Ingeniería con IA \(Gemini\)/i }));
    expect(screen.getByText(/salidas JSON deterministas/i)).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /Cómo uso IA Gemini y genero videos con código/i })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /03 · Masterización FFmpeg/i }));
    expect(screen.getByText(/silenceremove calibrado a 0\.32s/i)).toBeInTheDocument();
  });

  it('adapts ProfesorFunkoAvatar pose, polarity, aria-expanded, and quick jump links', () => {
    const onNavigate = vi.fn();
    const { rerender } = render(
      <ProfesorFunkoAvatar
        activeChapterId="tecnologias"
        polarity="dark"
        defaultOpen={true}
        onNavigate={onNavigate}
      />
    );

    const avatar = screen.getByTestId('profesor-funko-avatar');
    expect(avatar).toHaveAttribute('data-pose', 'idea');
    expect(avatar).toHaveAttribute('data-polarity', 'dark');

    const toggleBtn = screen.getByRole('button', { name: /Minimizar guía del Profesor/i });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByRole('link', { name: /Proyectos/i }));
    expect(onNavigate).toHaveBeenCalledWith('proyectos');

    rerender(
      <ProfesorFunkoAvatar
        activeChapterId="trayectoria"
        polarity="light"
        defaultOpen={true}
        onNavigate={onNavigate}
      />
    );
    expect(avatar).toHaveAttribute('data-pose', 'pointer');
    expect(avatar).toHaveAttribute('data-polarity', 'light');
    expect(screen.getByText(/noviembre de 2026/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Ocultar guía/i }));
    expect(screen.queryByText(/noviembre de 2026/i)).not.toBeInTheDocument();
  });
});
