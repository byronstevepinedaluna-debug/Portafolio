import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaServer, FaTimes, FaPlay } from 'react-icons/fa';
import ChapterSection from '../components/ChapterSection';
import { PROJECTS, PROJECT_FILTERS } from '../data/projectsData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

function ProjectRow({ project, index, prefersReducedMotion }) {
  const hasVideo = Boolean(project.video);
  const [activeMedia, setActiveMedia] = useState(hasVideo ? 'video' : 0);
  const [videoStarted, setVideoStarted] = useState(false);
  const videoRef = useRef(null);
  const isShowingVideo = hasVideo && activeMedia === 'video';
  const currentImg = project.images[typeof activeMedia === 'number' ? activeMedia : 0] || project.images[0];
  const reversedOnDesktop = index % 2 === 1;

  const handlePlayVideo = async () => {
    const el = videoRef.current;
    if (!el) return;
    setVideoStarted(true);
    try {
      await el.play();
    } catch {
      // Autoplay blocked fallback: native controls remain available
    }
  };

  return (
    <motion.article
      data-testid="project-entry"
      initial={prefersReducedMotion ? false : { y: 14 }}
      whileInView={prefersReducedMotion ? undefined : { y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35 }}
      className="py-10 border-b border-studio-border grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
    >
      {/* Interactive media dossier column (supports Remotion demo video + object-contain captures) */}
      <div className={`lg:col-span-6 space-y-3 ${reversedOnDesktop ? 'lg:order-2' : ''}`}>
        <div className="relative aspect-video bg-studio-bg border border-studio-border overflow-hidden">
          {isShowingVideo ? (
            <>
              <video
                ref={videoRef}
                poster={project.videoPoster}
                preload="metadata"
                playsInline
                controls={videoStarted}
                onPlay={() => setVideoStarted(true)}
                onEnded={() => setVideoStarted(false)}
                aria-label={`Video demostrativo del proyecto ${project.name}`}
                className="w-full h-full object-contain bg-studio-bg"
              >
                <source src={project.video} type="video/mp4" />
                Tu navegador no soporta video HTML5.
              </video>

              {!videoStarted && (
                <div className="absolute inset-0 flex flex-col justify-between p-3 pointer-events-none">
                  <div className="flex items-center justify-end gap-2">
                    <span className="px-2 py-0.5 bg-studio-bg/90 border border-studio-border font-mono text-[10px] sm:text-xs uppercase tracking-wider text-white">
                      {project.index} · {project.year}
                    </span>
                    <span className="font-mono text-[10px] sm:text-xs text-studio-text bg-studio-bg/90 px-2.5 py-0.5 border border-studio-border">
                      Remotion · Demo en Vivo
                    </span>
                  </div>
                  <div className="flex items-center justify-center pointer-events-auto">
                    <button
                      type="button"
                      onClick={handlePlayVideo}
                      aria-label={`Reproducir video demo de ${project.name}`}
                      className="w-14 h-14 flex items-center justify-center bg-studio-bg/90 hover:bg-crimson-bright text-white border border-white/30 hover:border-crimson-bright transition-all cursor-pointer shadow-2xl"
                      style={{ clipPath: 'polygon(14% 0%, 100% 0%, 100% 86%, 86% 100%, 0% 100%, 0% 14%)' }}
                    >
                      <FaPlay className="w-4 h-4 ml-0.5" />
                    </button>
                  </div>
                  <div />
                </div>
              )}
            </>
          ) : (
            <>
              <img
                src={currentImg}
                alt={`Captura ${(typeof activeMedia === 'number' ? activeMedia : 0) + 1} del proyecto ${project.name}`}
                loading="lazy"
                className="w-full h-full object-contain object-center"
              />
              <span
                className="absolute top-2.5 left-2.5 px-2.5 py-0.5 bg-studio-bg/90 border border-studio-border font-mono text-[11px] uppercase tracking-wider text-white pointer-events-none"
              >
                {project.index} · {project.year}
              </span>
            </>
          )}
        </div>

        {(hasVideo || project.images.length > 1) && (
          <div className="grid grid-cols-4 gap-2">
            {hasVideo && (
              <button
                type="button"
                onClick={() => setActiveMedia('video')}
                aria-label={`Ver video demo de ${project.name}`}
                className={`relative aspect-video overflow-hidden border bg-studio-surface transition-all cursor-pointer ${
                  isShowingVideo
                    ? 'border-crimson-bright opacity-100'
                    : 'border-studio-border opacity-65 hover:opacity-95'
                }`}
              >
                <img
                  src={project.videoPoster || project.images[0]}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center gap-0.5 text-white">
                  <FaPlay className="w-3 h-3 text-crimson-bright" />
                  <span className="font-mono text-[9px] uppercase tracking-wider font-bold">Video Demo</span>
                </span>
              </button>
            )}
            {project.images.map((imgSrc, imgIdx) => {
              const selected = !isShowingVideo && imgIdx === activeMedia;
              return (
                <button
                  key={`${project.id}-img-${imgIdx}`}
                  type="button"
                  onClick={() => {
                    setVideoStarted(false);
                    setActiveMedia(imgIdx);
                  }}
                  aria-label={`Ver captura ${imgIdx + 1} de ${project.name}`}
                  className={`aspect-video overflow-hidden border bg-studio-surface transition-all cursor-pointer ${
                    selected
                      ? 'border-crimson-bright opacity-100'
                      : 'border-studio-border opacity-60 hover:opacity-95'
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Editorial engineering breakdown column */}
      <div className={`lg:col-span-6 space-y-5 ${reversedOnDesktop ? 'lg:order-1' : ''}`}>
        <div>
          <div
            className="font-mono text-xs uppercase tracking-[0.18em] font-bold"
            style={{ color: project.accent }}
          >
            {project.category}
          </div>
          <h3 className="mt-1 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
            {project.name}
          </h3>
          <p className="mt-1 font-mono text-xs sm:text-sm text-studio-muted">
            {project.subtitle}
          </p>
        </div>

        <p className="text-sm sm:text-base text-studio-text leading-relaxed">
          {project.description}
        </p>

        <ul className="space-y-1.5 border-l-2 border-studio-border pl-4">
          {project.highlights.map((bullet) => (
            <li key={bullet} className="text-sm text-studio-muted leading-snug">
              {bullet}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {project.techLabels.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 border border-studio-border bg-studio-bg font-mono text-xs text-studio-text"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-studio-border hover:border-white bg-studio-surface text-white font-mono text-xs uppercase tracking-wider transition-colors"
          >
            <FaGithub className="w-4 h-4" />
            <span>Código Fuente</span>
          </a>

          {project.secondaryRepoUrl && (
            <a
              href={project.secondaryRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-studio-border hover:border-telemetry text-studio-text font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <FaServer className="w-3.5 h-3.5 text-telemetry" />
              <span>API Server</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-crimson-bright hover:bg-crimson text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Ver Despliegue</span>
              <FaExternalLinkAlt className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ activeTechFilter = '', onClearFilter }) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const prefersReducedMotion = usePrefersReducedMotion();

  const effectiveSlugFilter = activeTechFilter || selectedFilter;

  const filteredProjects = useMemo(() => {
    if (!effectiveSlugFilter || effectiveSlugFilter === 'all') {
      return PROJECTS;
    }

    const preset = PROJECT_FILTERS.find((f) => f.id === effectiveSlugFilter);
    const targetSlugs = preset?.slugs || [effectiveSlugFilter];

    return PROJECTS.filter((project) =>
      project.techSlugs.some((slug) => targetSlugs.includes(slug))
    );
  }, [effectiveSlugFilter]);

  const handleFilterClick = (filterId) => {
    if (activeTechFilter && onClearFilter) {
      onClearFilter();
    }
    setSelectedFilter(filterId);
  };

  return (
    <ChapterSection
      id="proyectos"
      index="05"
      kicker="ARCHIVO DE PRODUCCIÓN"
      title="7 PROYECTOS REALES EN PRODUCCIÓN Y CÓDIGO"
      subtitle="Desde plataformas 3D en WebXR y módulos ERP Odoo en Docker hasta banca transaccional ACID y maquetación fundacional con SHOESKI."
      polarity="dark"
    >
      {/* Unified filter bar across all 7 projects */}
      <div className="pb-6 border-b border-studio-border flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((filter) => {
            const active = !activeTechFilter && selectedFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleFilterClick(filter.id)}
                className={`px-3.5 py-2 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'bg-crimson-bright border-crimson-bright text-white font-bold'
                    : 'bg-studio-bg border-studio-border text-studio-muted hover:text-white hover:border-studio-text/40'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {activeTechFilter && (
          <button
            type="button"
            onClick={() => {
              onClearFilter?.();
              setSelectedFilter('all');
            }}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-sky-950/80 border border-telemetry text-sky-100 font-mono text-xs uppercase cursor-pointer"
          >
            <span>Filtro Stack: {activeTechFilter}</span>
            <FaTimes className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Hairline-divided alternating showcase or clean recovery state */}
      {filteredProjects.length === 0 ? (
        <div className="py-16 border-b border-studio-border text-center space-y-4">
          <p className="text-base text-studio-muted">
            No hay proyectos filtrados para la etiqueta técnica seleccionada ({effectiveSlugFilter}).
          </p>
          <button
            type="button"
            onClick={() => handleFilterClick('all')}
            className="px-5 py-2.5 bg-crimson-bright hover:bg-crimson text-white font-mono text-xs uppercase tracking-wider cursor-pointer"
          >
            Ver todos (7)
          </button>
        </div>
      ) : (
        <div>
          {filteredProjects.map((project, idx) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={idx}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      )}
    </ChapterSection>
  );
}
