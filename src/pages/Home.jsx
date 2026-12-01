import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import perfilImg from '../assets/Perfil.jpeg';
import HeroVideoStage from '../components/HeroVideoStage';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const STACK_PREVIEW = ['JAVA', 'JS', 'SQL', 'PYTHON', 'REACT', 'DOCKER'];

export default function Home() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const enterProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="inicio"
      data-chapter-id="inicio"
      data-polarity="dark"
      className="relative w-full min-h-[calc(100vh-64px)] bg-studio-bg text-studio-text blueprint-grid flex flex-col justify-between overflow-hidden"
    >
      {/* Exposed horizontal crimson architectural axis behind portrait & stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-0 right-0 top-[46%] h-px bg-crimson/45 z-0"
      />

      {/* Top corner technical coordinates */}
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pt-3 flex items-center justify-between font-mono text-[10px] sm:text-xs tracking-[0.2em] text-studio-muted uppercase">
        <span>01 · PORTAFOLIO</span>
        <span>LAT 14.63°N · GUATEMALA</span>
      </div>

      {/* Main focal dual-column architectural stage */}
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 py-4 lg:py-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
        {/* Left column: Diagonal chamfered graduation portrait + memorial tribute */}
        <motion.div
          {...enterProps}
          className="lg:col-span-5 flex flex-col items-center lg:items-start"
        >
          <div className="relative w-full max-w-[188px] sm:max-w-[270px] lg:max-w-[300px] mx-auto lg:mx-0">
            {/* Hairline architectural crosshairs */}
            <span aria-hidden="true" className="hidden sm:block absolute -left-4 top-6 w-8 h-px bg-crimson-bright/80" />
            <span aria-hidden="true" className="hidden sm:block absolute left-6 -top-4 w-px h-8 bg-crimson-bright/80" />
            <span aria-hidden="true" className="hidden sm:block absolute -right-4 bottom-6 w-8 h-px bg-crimson-bright/80" />
            <span aria-hidden="true" className="hidden sm:block absolute right-6 -bottom-4 w-px h-8 bg-crimson-bright/80" />

            {/* Outer crimson bevel polygon + inner diagonal portrait crop (never circular) */}
            <div
              className="p-[2px] bg-gradient-to-br from-crimson-bright via-studio-border to-crimson"
              style={{ clipPath: 'polygon(22% 0%, 100% 0%, 100% 76%, 78% 100%, 0% 100%, 0% 24%)' }}
            >
              <div className="clip-portrait-diagonal bg-studio-surface overflow-hidden aspect-[356/454]">
                <img
                  src={perfilImg}
                  alt="Retrato de graduación de Byron Steve Pineda Luna en Fundación Kinal"
                  className="clip-portrait-diagonal w-full h-full object-cover object-top block"
                />
              </div>
            </div>
          </div>

          <blockquote className="mt-3 max-w-[360px] text-center lg:text-left">
            <p className="italic text-xs sm:text-sm text-studio-text/90 leading-snug">
              “Si puedes imaginarlo, puedes programarlo”
            </p>
            <footer className="mt-0.5 font-mono text-[11px] text-studio-muted">
              — Alejandro Taboada (1997-2019)
            </footer>
          </blockquote>
        </motion.div>

        {/* Right column: Oversized condensed headline + crimson bar + Remotion video stage + CTA */}
        <motion.div
          {...enterProps}
          className="lg:col-span-7 flex flex-col items-start space-y-3"
        >
          <div className="w-full">
            <h1 className="font-display text-4xl sm:text-6xl xl:text-[4.65rem] font-extrabold uppercase tracking-tight leading-[0.88] text-white">
              BYRON PINEDA
            </h1>
            <div className="mt-1.5 px-3 py-1.5 bg-crimson/85 border-l-4 border-crimson-bright inline-block w-full sm:w-auto sm:min-w-[92%]">
              <p className="font-display text-base sm:text-2xl font-bold uppercase tracking-[0.06em] text-white leading-none">
                FULL STACK Y CÓDIGO EN VIDEO
              </p>
            </div>
          </div>

          <div className="w-full max-w-[600px]">
            <HeroVideoStage />
          </div>

          <div className="w-full max-w-[600px] pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-studio-muted max-w-sm leading-snug">
              Graduado de Perito en Computación en{' '}
              <a
                href="https://www.kinal.org.gt/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-studio-text underline decoration-crimson-bright underline-offset-4 hover:text-white transition-colors"
              >
                Fundación Kinal
              </a>
              . 7 proyectos reales en código abierto y producción.
            </p>

            <a
              href="#proyectos"
              className="inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-crimson-bright hover:bg-crimson text-white font-semibold text-sm tracking-wide transition-colors shrink-0 shadow-lg shadow-crimson/25"
            >
              <span>Explorar Proyectos</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom stack preview index bar */}
      <div className="w-full border-t border-studio-border bg-studio-bg/95 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <a
            href="#tecnologias"
            className="flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm tracking-[0.16em] text-studio-muted hover:text-white transition-colors"
          >
            <span className="text-studio-text font-semibold">03 / LENGUAJES Y HERRAMIENTAS:</span>
            <span className="text-white font-bold flex flex-wrap items-center gap-2">
              {STACK_PREVIEW.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span>{tech}</span>
                  {idx < STACK_PREVIEW.length - 1 && (
                    <span className="text-crimson-bright" aria-hidden="true">·</span>
                  )}
                </React.Fragment>
              ))}
            </span>
          </a>

          <a
            href="#tecnologias"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-telemetry hover:underline underline-offset-4 sm:pr-16"
          >
            Abrir 23 videos técnicos →
          </a>
        </div>
      </div>
    </section>
  );
}
