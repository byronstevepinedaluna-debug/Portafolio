import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaTimes, FaCommentDots } from 'react-icons/fa';
import { getChapterById } from '../data/chapters';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import ProfesorFunkoVector from './ProfesorFunkoVector';

export default function ProfesorFunkoAvatar({
  activeChapterId = 'inicio',
  polarity = 'dark',
  defaultOpen = true,
  onNavigate,
}) {
  const [manualOpen, setManualOpen] = useState(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const chapter = getChapterById(activeChapterId);
  const isLight = polarity === 'light';
  const pose = chapter.funkoPose || 'clasped';

  const isBubbleOpen = manualOpen !== null ? manualOpen : defaultOpen && activeChapterId !== 'inicio';

  const handleToggle = () => {
    setManualOpen((prev) => {
      const current = prev !== null ? prev : defaultOpen && activeChapterId !== 'inicio';
      return !current;
    });
  };

  const handleQuickJump = (event, targetId) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(targetId);
    }
  };

  return (
    <div
      data-testid="profesor-funko-avatar"
      data-pose={pose}
      data-polarity={polarity}
      className="fixed bottom-4 right-4 z-40 flex items-end gap-2.5"
    >
      {isBubbleOpen && (
        <motion.div
          key={chapter.id}
          initial={prefersReducedMotion ? false : { x: 6 }}
          animate={prefersReducedMotion ? undefined : { x: 0 }}
          transition={{ duration: 0.16 }}
          className={`max-w-[248px] sm:max-w-[278px] px-3.5 py-3 border text-xs leading-relaxed backdrop-blur-md ${
            isLight
              ? 'bg-paper-surface/95 border-paper-border text-paper-ink shadow-md'
              : 'bg-studio-surface/95 border-studio-border text-studio-text shadow-xl'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-crimson-bright font-bold">
              PROFESOR · {chapter.index} · ¡Hola Mundo!
            </span>
            <button
              type="button"
              onClick={() => setManualOpen(false)}
              aria-label="Ocultar guía"
              className={`p-0.5 transition-colors cursor-pointer ${
                isLight ? 'text-paper-muted hover:text-paper-ink' : 'text-studio-muted hover:text-white'
              }`}
            >
              <FaTimes className="w-3 h-3" />
            </button>
          </div>

          <p className={isLight ? 'text-paper-ink' : 'text-studio-text'}>
            {chapter.funkoTip}
          </p>

          <div
            className={`mt-2.5 pt-2 border-t flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase ${
              isLight ? 'border-paper-border' : 'border-studio-border'
            }`}
          >
            <a
              href="#tecnologias"
              onClick={(e) => handleQuickJump(e, 'tecnologias')}
              className="text-telemetry hover:underline underline-offset-2"
            >
              Lab Tech
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#proyectos"
              onClick={(e) => handleQuickJump(e, 'proyectos')}
              className="text-crimson-bright hover:underline underline-offset-2"
            >
              Proyectos
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#contacto"
              onClick={(e) => handleQuickJump(e, 'contacto')}
              className={isLight ? 'text-paper-ink hover:underline' : 'text-white hover:underline'}
            >
              Contactar
            </a>
          </div>
        </motion.div>
      )}

      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isBubbleOpen}
        aria-label={isBubbleOpen ? 'Minimizar guía del Profesor' : 'Abrir guía del Profesor'}
        className={`relative w-12 h-16 sm:w-14 sm:h-20 p-1 transition-transform hover:scale-105 cursor-pointer border ${
          isLight
            ? 'bg-paper-surface/95 border-paper-border shadow-md'
            : 'bg-studio-surface/95 border-studio-border shadow-xl'
        }`}
      >
        <ProfesorFunkoVector
          pose={pose}
          breathing={0}
          waveAngle={pose === 'waving' ? 8 : 0}
          showStand={false}
        />
        {!isBubbleOpen && (
          <span
            aria-hidden="true"
            className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-crimson-bright text-white flex items-center justify-center text-[9px]"
          >
            <FaCommentDots />
          </span>
        )}
      </button>
    </div>
  );
}
