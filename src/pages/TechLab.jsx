import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import ChapterSection from '../components/ChapterSection';
import TechVideoPlayer from '../components/TechVideoPlayer';
import { TECH_CATEGORIES, TECH_ITEMS } from '../data/techStack';
import techAudioTimestamps from '../data/techAudioTimestamps.json';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function TechLab({ onSelectProjectTech }) {
  const [activeCategory, setActiveCategory] = useState('lenguajes');
  const [activeSlug, setActiveSlug] = useState('java');
  const prefersReducedMotion = usePrefersReducedMotion();

  const categoryItems = useMemo(
    () => TECH_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeItem = useMemo(
    () => TECH_ITEMS.find((item) => item.slug === activeSlug) || categoryItems[0] || TECH_ITEMS[0],
    [activeSlug, categoryItems]
  );

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const firstInCat = TECH_ITEMS.find((item) => item.category === catId);
    if (firstInCat) setActiveSlug(firstInCat.slug);
  };

  return (
    <ChapterSection
      id="tecnologias"
      index="03"
      kicker="LABORATORIO DE TECNOLOGÍAS"
      title="LENGUAJES Y HERRAMIENTAS EN VIVO"
      subtitle="Sin barras de porcentaje ni cajas repetidas: selecciona cualquiera de mis 5 lenguajes o 18 herramientas para reproducir su explicación técnica generada con código Remotion + voz neuronal."
      polarity="dark"
    >
      {/* Category horizontal ruler */}
      <div
        role="tablist"
        aria-label="Categorías tecnológicas"
        className="flex flex-wrap gap-2 pb-4 border-b border-studio-border"
      >
        {TECH_CATEGORIES.map((cat) => {
          const isSelected = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-crimson-bright border-crimson-bright text-white font-bold'
                  : 'bg-studio-bg border-studio-border text-studio-muted hover:text-white hover:border-studio-text/40'
              }`}
            >
              <span className="opacity-70 mr-2">{cat.index}</span>
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Technology switcher strip for active category */}
      <div className="py-5 flex flex-wrap gap-2.5 border-b border-studio-border">
        {categoryItems.map((item) => {
          const isCurrent = item.slug === activeItem.slug;
          return (
            <button
              key={item.slug}
              type="button"
              onClick={() => setActiveSlug(item.slug)}
              className={`px-3.5 py-2 text-sm font-medium border-b-2 transition-all cursor-pointer ${
                isCurrent
                  ? 'text-white border-crimson-bright bg-studio-surface font-semibold'
                  : 'text-studio-muted border-transparent hover:text-white hover:border-studio-border'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Main split interactive blueprint stage */}
      <motion.div
        key={activeItem.slug}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        {/* Left editorial knowledge sheet */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: activeItem.accentColor }}>
              {activeItem.tagline}
            </div>
            <h3 className="mt-1 font-display text-4xl sm:text-5xl font-extrabold uppercase text-white tracking-tight">
              {activeItem.name}
            </h3>
          </div>

          <div className="border-t border-studio-border divide-y divide-studio-border/80">
            <div className="py-4">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-telemetry font-bold mb-1.5">
                Para qué sirve
              </div>
              <p className="text-sm sm:text-base text-studio-text leading-relaxed">
                {activeItem.whatItIsFor}
              </p>
            </div>

            <div className="py-4">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright font-bold mb-1.5">
                Cuándo usarlo
              </div>
              <p className="text-sm sm:text-base text-studio-muted leading-relaxed">
                {activeItem.whenToUse}
              </p>
            </div>

            <div className="py-4">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-studio-text font-bold mb-2">
                Lo que Byron domina
              </div>
              <ul className="space-y-2">
                {activeItem.whatIKnow.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-studio-muted">
                    <span className="text-crimson-bright font-mono mt-0.5">—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-studio-muted">
              Aplicado en:
            </span>
            {activeItem.relatedProjectIds.map((projId) => (
              <a
                key={projId}
                href="#proyectos"
                onClick={() => onSelectProjectTech?.(activeItem.slug, projId)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-studio-border bg-studio-surface hover:border-crimson-bright font-mono text-xs uppercase text-white transition-colors"
              >
                <span>{projId}</span>
                <FaArrowRight className="w-2.5 h-2.5 text-crimson-bright" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Remotion Live Player */}
        <div className="lg:col-span-7">
          <TechVideoPlayer
            item={activeItem}
            timestampEntry={techAudioTimestamps[activeItem.slug]}
          />
        </div>
      </motion.div>
    </ChapterSection>
  );
}
