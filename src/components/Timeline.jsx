import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGraduationCap } from 'react-icons/fa';
import ChapterSection from './ChapterSection';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const MILESTONES = [
  {
    phase: 'NOVIEMBRE 2026',
    title: 'Graduado de Perito en Computación',
    subtitle: 'Fundación Kinal · Culminación de carrera técnica',
    summary:
      'Completé satisfactoriamente los estudios de Perito en Computación integrando proyectos reales de alto alcance: recorridos inmersivos 3D con KinalVR en WebXR, desarrollo de módulos ERP MotoGarage sobre Python/Odoo/Docker, apps móviles en React Native y despliegue en producción.',
    tags: ['WebXR / Three.js', 'Odoo ERP', 'Python', 'Docker', 'React Native'],
    highlight: true,
  },
  {
    phase: 'SEXTO PERITO',
    title: 'Frontend Moderno, APIs REST y Seguridad',
    subtitle: 'Especialización Full Stack Web & Fintech',
    summary:
      'Transición hacia arquitecturas desacopladas cliente-servidor con React, Vite y Tailwind CSS conectados a APIs Express en Node.js. Implementación de seguridad con JSON Web Tokens, bcrypt, bases de datos MongoDB/PostgreSQL, pruebas con Postman y carga media en Cloudinary.',
    tags: ['React + Vite', 'Node.js / Express', 'JWT & ACID', 'PostgreSQL', 'MongoDB'],
    highlight: false,
  },
  {
    phase: 'QUINTO PERITO',
    title: 'Fundamentos Sólidos, Java, Web Base y Redes',
    subtitle: 'Bases de ingeniería y certificación técnica',
    summary:
      'Dominio de algoritmos y Programación Orientada a Objetos en Java, interfaces de escritorio JavaFX con MySQL y JDBC, estándares web Java EE / JSP, maquetación pura en HTML5/CSS3 con SHOESKI, ExpoKinal y formación técnica en redes Cisco CCNA.',
    tags: ['Java / POO', 'JavaFX & JSP', 'MySQL', 'HTML5 & CSS3', 'Cisco CCNA'],
    highlight: false,
  },
];

export default function Timeline() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <ChapterSection
      id="trayectoria"
      index="04"
      kicker="CRÓNICA ACADÉMICA"
      title="TRAYECTORIA EN FUNDACIÓN KINAL"
      subtitle="El capítulo cambia deliberadamente a papel arquitectónico para documentar el recorrido cronológico desde los cimientos en Quinto Perito hasta mi graduación en noviembre de 2026."
      polarity="light"
    >
      <div className="relative pl-6 sm:pl-10 border-l-2 border-paper-border space-y-14">
        {MILESTONES.map((item, idx) => (
          <motion.article
            key={item.phase}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-paper-border/80 last:border-b-0 last:pb-0"
          >
            {/* Square architectural pin on timeline axis */}
            <span
              aria-hidden="true"
              className={`absolute -left-[33px] sm:-left-[49px] top-1.5 w-3.5 h-3.5 border-2 ${
                item.highlight
                  ? 'bg-crimson-bright border-paper-bg shadow-sm'
                  : 'bg-paper-surface border-paper-ink'
              }`}
            />

            <div className="lg:col-span-4 space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.18em] uppercase text-crimson">
                {item.highlight && <FaGraduationCap className="w-4 h-4 text-crimson-bright" />}
                <span>{item.phase}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-paper-ink leading-tight">
                {item.title}
              </h3>
              <p className="text-xs font-mono uppercase tracking-wider text-paper-muted">
                {item.subtitle}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <p className="text-base sm:text-lg text-paper-ink/90 leading-relaxed">
                {item.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 border border-paper-border bg-paper-surface font-mono text-xs text-paper-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-12 pt-6 border-t border-paper-border flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-wider text-paper-muted">
          Guatemala de la Asunción · Centro Educativo Técnico Laboral Kinal
        </p>
        <a
          href="https://www.kinal.org.gt/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-crimson hover:text-crimson-bright transition-colors"
        >
          <span>Visitar sitio oficial Fundación Kinal</span>
          <FaExternalLinkAlt className="w-3 h-3" />
        </a>
      </div>
    </ChapterSection>
  );
}
