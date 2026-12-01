import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import ChapterSection from '../components/ChapterSection';
import TechVideoPlayer from '../components/TechVideoPlayer';
import { TECH_CATEGORIES, TECH_ITEMS, getTechBySlug } from '../data/techStack';
import { PROJECT_META_BY_ID } from '../data/projectsData';
import techAudioTimestamps from '../data/techAudioTimestamps.json';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const TARGET_LABELS = {
  ...PROJECT_META_BY_ID,
  trayectoria: { name: 'Trayectoria Kinal', href: '#trayectoria' },
  portafolio: { name: 'Este Portafolio', href: '#inicio' },
};

const CORE_AI_VIDEO_SLUGS = new Set([
  'gemini-ai',
  'remotion',
  'ffmpeg',
  'edge-tts',
  'whisper-sync',
]);

export default function TechLab({ onSelectProjectTech }) {
  const [activeCategory, setActiveCategory] = useState('lenguajes');
  const [activeSlug, setActiveSlug] = useState('java');
  const [matrixScope, setMatrixScope] = useState('core');
  const prefersReducedMotion = usePrefersReducedMotion();

  const categoryItems = useMemo(
    () => TECH_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeItem = useMemo(
    () => TECH_ITEMS.find((item) => item.slug === activeSlug) || categoryItems[0] || TECH_ITEMS[0],
    [activeSlug, categoryItems]
  );

  const matrixRows = useMemo(() => {
    if (matrixScope === 'all') return TECH_ITEMS;
    if (matrixScope === 'category') return categoryItems;
    return TECH_ITEMS.filter(
      (item) => item.category === 'lenguajes' || CORE_AI_VIDEO_SLUGS.has(item.slug)
    );
  }, [matrixScope, categoryItems]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const firstInCat = TECH_ITEMS.find((item) => item.category === catId);
    if (firstInCat) setActiveSlug(firstInCat.slug);
  };

  const selectTechnology = (slug) => {
    const target = getTechBySlug(slug);
    setActiveCategory(target.category);
    setActiveSlug(target.slug);
  };

  return (
    <ChapterSection
      id="tecnologias"
      index="03"
      kicker="LABORATORIO DE TECNOLOGÍAS"
      title="LENGUAJES, IA Y HERRAMIENTAS EN VIVO"
      subtitle="Sin barras de porcentaje ni cajas repetidas: selecciona cualquiera de mis 5 lenguajes o 22 herramientas (incluyendo Gemini IA, Remotion, FFmpeg, Edge-TTS y Whisper Sync) para reproducir su explicación en código y explorar cómo se conectan entre sí."
      polarity="dark"
    >
      {/* Category horizontal WAI-ARIA tablist */}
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
              id={`tab-${cat.id}`}
              role="tab"
              aria-selected={isSelected}
              aria-controls="techlab-panel"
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
      <div
        role="group"
        aria-label="Tecnologías de la categoría seleccionada"
        className="py-5 flex flex-wrap gap-2.5 border-b border-studio-border"
      >
        {categoryItems.map((item) => {
          const isCurrent = item.slug === activeItem.slug;
          return (
            <button
              key={item.slug}
              type="button"
              aria-pressed={isCurrent}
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

      {/* Main split interactive blueprint tabpanel */}
      <motion.div
        id="techlab-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeCategory}`}
        key={activeItem.slug}
        initial={prefersReducedMotion ? false : { y: 6 }}
        animate={prefersReducedMotion ? undefined : { y: 0 }}
        transition={{ duration: 0.2 }}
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
            {activeItem.relatedProjectIds.map((targetId) => {
              const targetMeta = TARGET_LABELS[targetId] || { name: targetId, href: '#proyectos' };
              return (
                <a
                  key={targetId}
                  href={targetMeta.href}
                  onClick={(e) => {
                    if (onSelectProjectTech) {
                      e.preventDefault();
                      onSelectProjectTech(activeItem.slug, targetId);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-studio-border bg-studio-surface hover:border-crimson-bright font-mono text-xs text-white transition-colors"
                >
                  <span>{targetMeta.name}</span>
                  <FaArrowRight className="w-2.5 h-2.5 text-crimson-bright" />
                </a>
              );
            })}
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

      {/* Open-canvas Connection Matrix Table */}
      <div className="mt-14 pt-10 border-t border-studio-border space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-telemetry font-bold">
              MAPA DE CONEXIONES · ARQUITECTURA EN ACCIÓN
            </div>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
              CÓMO SE CONECTAN Y QUÉ PUEDES CONSTRUIR
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'core', label: 'Lenguajes + IA & Video (10)' },
              { id: 'category', label: 'Categoría activa' },
              { id: 'all', label: `Matriz completa (${TECH_ITEMS.length})` },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={matrixScope === option.id}
                onClick={() => setMatrixScope(option.id)}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                  matrixScope === option.id
                    ? 'bg-crimson-bright border-crimson-bright text-white font-bold'
                    : 'bg-studio-bg border-studio-border text-studio-muted hover:text-white'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto border border-studio-border bg-studio-bg/60">
          <table
            aria-label="Tabla de conexiones tecnológicas"
            className="w-full text-left border-collapse min-w-[740px]"
          >
            <thead>
              <tr className="border-b border-studio-border bg-studio-surface font-mono text-[11px] uppercase tracking-[0.16em] text-studio-muted">
                <th className="py-3.5 px-4">Lenguaje / Tecnología</th>
                <th className="py-3.5 px-4">Se conecta con (clic para ver video)</th>
                <th className="py-3.5 px-4">Cosas que se pueden construir / usar</th>
                <th className="py-3.5 px-4">Proyecto / Capítulo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-studio-border/80 text-sm">
              {matrixRows.map((row) => {
                const isActiveRow = row.slug === activeItem.slug;
                return (
                  <tr
                    key={row.slug}
                    className={`transition-colors ${
                      isActiveRow ? 'bg-studio-surface/90' : 'hover:bg-studio-surface/40'
                    }`}
                  >
                    <td className="py-3.5 px-4 align-top">
                      <button
                        type="button"
                        onClick={() => selectTechnology(row.slug)}
                        className="text-left font-display text-lg font-bold uppercase tracking-wide text-white hover:text-telemetry transition-colors cursor-pointer inline-flex items-center gap-2"
                      >
                        <span
                          className="w-2 h-2 shrink-0"
                          style={{ backgroundColor: row.accentColor }}
                        />
                        <span>{row.name}</span>
                      </button>
                    </td>

                    <td className="py-3.5 px-4 align-top">
                      <div className="flex flex-wrap gap-1.5">
                        {row.connectsWith.map((connSlug) => {
                          const connItem = getTechBySlug(connSlug);
                          return (
                            <button
                              key={`${row.slug}-${connSlug}`}
                              type="button"
                              onClick={() => selectTechnology(connSlug)}
                              className="px-2 py-1 border border-studio-border bg-studio-bg hover:border-telemetry text-studio-text hover:text-telemetry font-mono text-[11px] transition-colors cursor-pointer"
                            >
                              {connItem.name}
                            </button>
                          );
                        })}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 align-top text-studio-muted leading-snug max-w-sm">
                      {row.whatCanBeBuilt}
                    </td>

                    <td className="py-3.5 px-4 align-top">
                      <div className="flex flex-wrap gap-1.5">
                        {row.relatedProjectIds.slice(0, 2).map((targetId) => {
                          const meta = TARGET_LABELS[targetId] || { name: targetId, href: '#proyectos' };
                          return (
                            <a
                              key={`${row.slug}-proj-${targetId}`}
                              href={meta.href}
                              onClick={(e) => {
                                if (onSelectProjectTech) {
                                  e.preventDefault();
                                  onSelectProjectTech(row.slug, targetId);
                                }
                              }}
                              className="inline-flex items-center gap-1 px-2 py-1 border border-studio-border hover:border-crimson-bright font-mono text-[11px] text-white transition-colors"
                            >
                              <span>{meta.name}</span>
                              <FaArrowRight className="w-2.5 h-2.5 text-crimson-bright" />
                            </a>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </ChapterSection>
  );
}
