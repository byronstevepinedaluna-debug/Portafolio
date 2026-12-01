import { useCallback, useEffect, useState } from 'react';
import { CHAPTERS, getChapterById } from '../data/chapters';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * Tracks the active portfolio chapter via getBoundingClientRect scrollspy and drives adaptive polarity.
 */
export function useActiveChapter(chapters = CHAPTERS) {
  const [activeChapterId, setActiveChapterId] = useState(chapters[0]?.id || 'inicio');
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const updateActiveChapter = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        const last = chapters[chapters.length - 1];
        if (last) setActiveChapterId(last.id);
        return;
      }

      const viewportAnchor = window.innerHeight * 0.34;
      let current = chapters[0]?.id || 'inicio';
      for (const chapter of chapters) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportAnchor) {
          current = chapter.id;
        }
      }
      setActiveChapterId(current);
    };

    window.addEventListener('scroll', updateActiveChapter, { passive: true });
    window.addEventListener('resize', updateActiveChapter, { passive: true });
    updateActiveChapter();

    return () => {
      window.removeEventListener('scroll', updateActiveChapter);
      window.removeEventListener('resize', updateActiveChapter);
    };
  }, [chapters]);

  const scrollToChapter = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      setActiveChapterId(id);
    },
    [prefersReducedMotion]
  );

  return {
    activeChapterId,
    activeChapter: getChapterById(activeChapterId),
    scrollToChapter,
  };
}
