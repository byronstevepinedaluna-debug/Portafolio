import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function ChapterSection({
  id,
  index,
  kicker,
  title,
  subtitle,
  polarity = 'dark',
  className = '',
  children,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isLight = polarity === 'light';

  return (
    <section
      id={id}
      data-chapter-id={id}
      data-polarity={polarity}
      className={`relative w-full scroll-mt-16 transition-colors duration-500 ${
        isLight
          ? 'bg-paper-bg text-paper-ink paper-grid border-y border-paper-border'
          : 'bg-studio-bg text-studio-text blueprint-grid'
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24">
        {title && (
          <motion.header
            initial={prefersReducedMotion ? false : { y: 12 }}
            whileInView={prefersReducedMotion ? undefined : { y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={`pb-8 mb-10 border-b ${
              isLight ? 'border-paper-border' : 'border-studio-border'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase">
                <span className="text-crimson-bright font-bold">{index}</span>
                <span className={isLight ? 'text-paper-muted' : 'text-studio-muted'}>/</span>
                <span className={isLight ? 'text-paper-muted' : 'text-studio-muted'}>
                  {kicker || 'CAPÍTULO'}
                </span>
              </div>
              <span
                className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
                  isLight ? 'text-paper-muted' : 'text-studio-muted'
                }`}
              >
                {isLight ? 'ARCHIVO ACADÉMICO · PAPEL' : 'ESTUDIO ACTIVO · LAT 14.63°N'}
              </span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.96]">
                {title}
              </h2>
              {subtitle && (
                <p
                  className={`max-w-xl text-sm sm:text-base leading-relaxed ${
                    isLight ? 'text-paper-muted' : 'text-studio-muted'
                  }`}
                >
                  {subtitle}
                </p>
              )}
            </div>
          </motion.header>
        )}

        {children}
      </div>
    </section>
  );
}
