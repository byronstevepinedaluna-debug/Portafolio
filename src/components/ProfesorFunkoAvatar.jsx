import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaTimes, FaCommentDots } from 'react-icons/fa';
import { getChapterById } from '../data/chapters';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import ProfesorFunkoVector from './ProfesorFunkoVector';

export default function ProfesorFunkoAvatar({
  activeChapterId = 'inicio',
  polarity = 'dark',
}) {
  const [open, setOpen] = useState(true);
  const prefersReducedMotion = usePrefersReducedMotion();
  const chapter = getChapterById(activeChapterId);
  const isLight = polarity === 'light';
  const pose = chapter.funkoPose || 'clasped';

  return (
    <div
      data-testid="profesor-funko-avatar"
      data-pose={pose}
      data-polarity={polarity}
      className="fixed bottom-5 left-5 z-40 flex items-end gap-3"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Minimizar guía del Profesor' : 'Abrir guía del Profesor'}
        className={`relative w-16 h-24 sm:w-20 sm:h-28 p-1 transition-transform hover:scale-105 cursor-pointer border ${
          isLight
            ? 'bg-paper-surface/95 border-paper-border shadow-md'
            : 'bg-studio-surface/95 border-studio-border shadow-xl'
        }`}
      >
        <ProfesorFunkoVector
          pose={pose}
          breathing={prefersReducedMotion ? 0 : 0.25}
          waveAngle={pose === 'waving' && !prefersReducedMotion ? 10 : 0}
          showStand={false}
        />
        {!open && (
          <span
            aria-hidden="true"
            className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-crimson-bright text-white flex items-center justify-center text-[10px]"
          >
            <FaCommentDots />
          </span>
        )}
      </button>

      {open && (
        <motion.div
          key={chapter.id}
          initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className={`max-w-[240px] sm:max-w-[270px] px-3.5 py-2.5 border text-xs leading-relaxed backdrop-blur-md ${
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
              onClick={() => setOpen(false)}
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
    </div>
  );
}
