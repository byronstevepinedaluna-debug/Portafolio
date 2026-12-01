import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaBriefcase } from 'react-icons/fa';
import { CHAPTERS } from '../data/chapters';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-studio-bg text-studio-text border-t border-studio-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-studio-border">
          <div className="space-y-3">
            <a href="#inicio" className="font-display text-3xl font-extrabold tracking-tight inline-block">
              ByronSteve<span className="text-crimson-bright">.</span>
            </a>
            <p className="text-sm text-studio-muted leading-relaxed">
              Graduado de Perito en Computación en Fundación Kinal (Guatemala, noviembre de 2026). Desarrollo Full Stack desde arquitectura REST y SQL hasta interfaces interactivas.
            </p>
            <p className="font-mono text-xs text-telemetry tracking-wider uppercase">
              Disponible · Primer empleo · Prácticas supervisadas · Freelance
            </p>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-studio-muted">
              Contacto Directo
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="mailto:byronstevepinedaluna@gmail.com"
                  className="inline-flex items-center gap-2.5 text-studio-text hover:text-crimson-bright transition-colors"
                >
                  <FaEnvelope className="w-4 h-4 text-crimson-bright shrink-0" />
                  <span>byronstevepinedaluna@gmail.com</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-studio-muted">
                <FaPhoneAlt className="w-4 h-4 text-studio-muted shrink-0" />
                <span>+502 3698 9854</span>
              </li>
              <li className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://github.com/byronstevepinedaluna-debug"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-studio-muted hover:text-white transition-colors"
                >
                  <FaGithub className="w-4 h-4" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/byron-steve-pineda-luna-481508358/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-studio-muted hover:text-white transition-colors"
                >
                  <FaLinkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  href="https://candidato.gt.computrabajo.com/candidate/home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-studio-muted hover:text-white transition-colors"
                >
                  <FaBriefcase className="w-3.5 h-3.5" /> Computrabajo
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-studio-muted">
              Capítulos del Portafolio
            </div>
            <nav aria-label="Navegación de pie de página" className="grid grid-cols-2 gap-2">
              {CHAPTERS.map((chapter) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  className="flex items-center gap-2 py-1 text-sm text-studio-muted hover:text-white transition-colors"
                >
                  <span className="font-mono text-xs text-crimson-bright">{chapter.index}</span>
                  <span>{chapter.label}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-studio-muted">
          <span>© {year} Byron Steve Pineda Luna · Guatemala</span>
          <span>Interfaz React 19 · Video programático con Remotion 4</span>
        </div>
      </div>
    </footer>
  );
}
