import { useCallback, useEffect, useState } from 'react';
import { CHAPTERS, getChapterById } from '../data/chapters';

function getInitialChapterId(chapters) {
  if (typeof window === 'undefined') return chapters[0]?.id || 'inicio';
  const rawHash = window.location.hash.replace(/^#/, '');
  return chapters.some((c) => c.id === rawHash) ? rawHash : chapters[0]?.id || 'inicio';
}

/**
 * Manages stepped chapter/phase navigation without long vertical scrolling,
 * syncing URL hashes and returning adjacent phase metadata + active polarity.
 */
export function useActiveChapter(chapters = CHAPTERS) {
  const [activeChapterId, setActiveChapterId] = useState(() => getInitialChapterId(chapters));

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleHashChange = () => {
      const target = window.location.hash.replace(/^#/, '');
      if (chapters.some((c) => c.id === target)) {
        setActiveChapterId(target);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, [chapters]);

  const selectChapter = useCallback(
    (id) => {
      if (!chapters.some((c) => c.id === id)) return;
      setActiveChapterId(id);

      if (typeof window !== 'undefined') {
        if (window.location.hash !== `#${id}` && window.history?.pushState) {
          window.history.pushState(null, '', `#${id}`);
        }
        if (
          typeof window.scrollTo === 'function' &&
          !window.navigator?.userAgent?.includes('jsdom')
        ) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }
    },
    [chapters]
  );

  const activeIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId)
  );
  const prevChapter = activeIndex > 0 ? chapters[activeIndex - 1] : null;
  const nextChapter = activeIndex < chapters.length - 1 ? chapters[activeIndex + 1] : null;

  return {
    activeChapterId,
    activeIndex,
    activeChapter: getChapterById(activeChapterId),
    prevChapter,
    nextChapter,
    selectChapter,
    scrollToChapter: selectChapter,
  };
}
