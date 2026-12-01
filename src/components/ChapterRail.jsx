import { CHAPTERS } from '../data/chapters';

export default function ChapterRail({
  chapters = CHAPTERS,
  activeChapterId = 'inicio',
  polarity = 'dark',
  onSelect,
}) {
  const isLight = polarity === 'light';

  const handleSelect = (id) => {
    if (onSelect) {
      onSelect(id);
      return;
    }
    const target = document.getElementById(id);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40">
      <nav
        aria-label="Capítulos"
        data-polarity={polarity}
        className={`flex flex-col items-end gap-2 py-3 px-2.5 border-r-2 transition-colors duration-300 ${
          isLight ? 'border-paper-border' : 'border-studio-border'
        }`}
      >
        {chapters.map((chapter) => {
          const isActive = chapter.id === activeChapterId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleSelect(chapter.id)}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-2.5 text-right py-1 focus:outline-none cursor-pointer"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.18em] uppercase transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 translate-x-0 font-bold'
                    : 'opacity-0 translate-x-2 group-hover:opacity-80 group-hover:translate-x-0'
                } ${isLight ? 'text-paper-ink' : 'text-studio-text'}`}
              >
                {chapter.shortLabel}
              </span>
              <span
                className={`font-mono text-xs tabular-nums px-1.5 py-0.5 transition-colors ${
                  isActive
                    ? 'text-white bg-crimson-bright font-bold'
                    : isLight
                      ? 'text-paper-muted hover:text-paper-ink'
                      : 'text-studio-muted hover:text-studio-text'
                }`}
              >
                {chapter.index}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
