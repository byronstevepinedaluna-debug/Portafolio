import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { CHAPTERS } from '../data/chapters';

export default function PhaseStepper({
  chapters = CHAPTERS,
  activeChapterId = 'inicio',
  polarity = 'dark',
  onSelect,
}) {
  const isLight = polarity === 'light';
  const currentIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId)
  );
  const prev = currentIdx > 0 ? chapters[currentIdx - 1] : null;
  const next = currentIdx < chapters.length - 1 ? chapters[currentIdx + 1] : chapters[0];
  const isLast = currentIdx === chapters.length - 1;

  return (
    <div
      data-polarity={polarity}
      className={`border-t transition-colors duration-300 ${
        isLight
          ? 'bg-paper-bg border-paper-border text-paper-ink'
          : 'bg-studio-bg border-studio-border text-studio-text'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col lg:flex-row items-center justify-between gap-4">
        <button
          type="button"
          disabled={!prev}
          onClick={() => prev && onSelect?.(prev.id)}
          className={`w-full lg:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] border transition-colors ${
            !prev
              ? 'opacity-40 cursor-not-allowed ' +
                (isLight ? 'border-paper-border text-paper-muted' : 'border-studio-border text-studio-muted')
              : 'cursor-pointer ' +
                (isLight
                  ? 'border-paper-border bg-paper-surface text-paper-ink hover:border-crimson-bright'
                  : 'border-studio-border bg-studio-surface text-studio-text hover:border-crimson-bright hover:text-white')
          }`}
        >
          <FaArrowLeft className="w-3 h-3" />
          <span>{prev ? `Anterior: ${prev.index} ${prev.label}` : 'Inicio (01)'}</span>
        </button>

        <nav
          aria-label="Fases del portafolio"
          className="flex flex-wrap items-center justify-center gap-1.5"
        >
          {chapters.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <button
                key={chapter.id}
                type="button"
                aria-current={isActive ? 'step' : undefined}
                onClick={() => onSelect?.(chapter.id)}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-crimson-bright border-crimson-bright text-white font-bold'
                    : isLight
                      ? 'bg-paper-surface border-paper-border text-paper-muted hover:text-paper-ink hover:border-paper-ink/40'
                      : 'bg-studio-bg border-studio-border text-studio-muted hover:text-white hover:border-studio-text/40'
                }`}
              >
                <span className="opacity-75 mr-1">{chapter.index}</span>
                {chapter.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => onSelect?.(next.id)}
          className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-2.5 bg-crimson-bright hover:bg-crimson text-white font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-lg shadow-crimson/20"
        >
          <span>
            {isLast ? `Volver al inicio (${next.index})` : `Siguiente: ${next.index} ${next.label}`}
          </span>
          <FaArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
