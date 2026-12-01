import { useCallback, useEffect, useState } from 'react';
import { CHAPTERS, getChapterById } from '../data/chapters';

/**
 * Tracks which portfolio chapter is currently in view and drives adaptive polarity.
 */
export function useActiveChapter(chapters = CHAPTERS) {
  const [activeChapterId, setActiveChapterId] = useState(chapters[0]?.id || 'inicio');

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.32;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        const last = chapters[chapters.length - 1];
        if (last) setActiveChapterId(last.id);
        return;
      }

      let current = chapters[0]?.id || 'inicio';
      for (const chapter of chapters) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const top = el.offsetTop;
        if (scrollMarker >= top) {
          current = chapter.id;
        }
      }
      setActiveChapterId(current);
    };

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0 && visible[0].target.id) {
            setActiveChapterId(visible[0].target.id);
          }
        },
        { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
      );

      chapters.forEach((c) => {
        const el = document.getElementById(c.id);
        if (el) observer.observe(el);
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (observer) observer.disconnect();
    };
  }, [chapters]);

  const scrollToChapter = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveChapterId(id);
  }, []);

  return {
    activeChapterId,
    activeChapter: getChapterById(activeChapterId),
    scrollToChapter,
  };
}
