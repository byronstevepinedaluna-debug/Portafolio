import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaTimes, FaCommentDots } from 'react-icons/fa';
import { getChapterById } from '../data/chapters';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import ProfesorFunkoVector from './ProfesorFunkoVector';

export default function ProfesorFunkoAvatar({
  activeChapterId = 'inicio',
  polarity = 'dark',
}) {
  const [manualOpen, setManualOpen] = useState(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const chapter = getChapterById(activeChapterId);
  const isLight = polarity === 'light';
  const pose = chapter.funkoPose || 'clasped';

  // Keep Hero (inicio) visually clean until user clicks or scrolls to chapters 02-05
  const isBubbleOpen = manualOpen !== null ? manualOpen : activeChapterId !== 'inicio';

  const handleToggle = () => {
    setManualOpen((prev) => {
      const current = prev !== null ? prev : activeChapterId !== 'inicio';
      return !current;
    });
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
          initial={prefersReducedMotion ? false : { opacity: 0, x: 8 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.18 }}
          className={`max-w-[235px] sm:max-w-[260px] px-3.5 py-2.5 border text-xs leading-relaxed backdrop-blur-md ${
            isLight
              ? 'bg-paper-surface/95 border-paper-border text-paper-ink shadow-md'
              : 'bg-studio-surface/95 border-studio-border text-studio-text shadow-xl'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-crimson-bright font-bold">
              PROFESOR · {chapter.index}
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
        </motion.div>
      )}

      <button
        type="button"
        onClick={handleToggle}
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
