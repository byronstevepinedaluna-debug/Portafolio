import { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa';
import { CHAPTERS } from '../data/chapters';

export default function Navbar({
  activeChapterId = 'inicio',
  polarity = 'dark',
  onNavigate,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLight = polarity === 'light';

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (event, id) => {
    setMobileOpen(false);
    if (onNavigate) {
      event.preventDefault();
      onNavigate(id);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300 ${
        isLight
          ? 'bg-paper-bg/92 border-paper-border text-paper-ink'
          : 'bg-studio-bg/92 border-studio-border text-studio-text'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        <a
          href="#inicio"
          onClick={(e) => handleLinkClick(e, 'inicio')}
          className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight flex items-baseline gap-0.5 select-none"
        >
          <span>ByronSteve</span>
          <span className="text-crimson-bright">.</span>
        </a>

        <nav
          aria-label="Navegación principal"
          data-polarity={polarity}
          className="hidden md:flex items-center gap-7"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => handleLinkClick(e, chapter.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? isLight
                      ? 'text-paper-ink font-semibold'
                      : 'text-white font-semibold'
                    : isLight
                      ? 'text-paper-muted hover:text-paper-ink'
                      : 'text-studio-muted hover:text-studio-text'
                }`}
              >
                {chapter.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-1 h-[2px] bg-crimson-bright"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/byronstevepinedaluna-debug"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Byron Pineda"
            className={`p-2 transition-colors ${
              isLight
                ? 'text-paper-muted hover:text-paper-ink'
                : 'text-studio-muted hover:text-white'
            }`}
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/byron-steve-pineda-luna-481508358/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Byron Pineda"
            className={`p-2 transition-colors ${
              isLight
                ? 'text-paper-muted hover:text-paper-ink'
                : 'text-studio-muted hover:text-white'
            }`}
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:byronstevepinedaluna@gmail.com"
            aria-label="Enviar correo a Byron Pineda"
            className={`hidden sm:inline-flex p-2 transition-colors ${
              isLight
                ? 'text-paper-muted hover:text-paper-ink'
                : 'text-studio-muted hover:text-white'
            }`}
          >
            <FaEnvelope className="w-5 h-5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className={`md:hidden p-2 border transition-colors ${
              isLight
                ? 'border-paper-border text-paper-ink'
                : 'border-studio-border text-studio-text'
            }`}
          >
            {mobileOpen ? <FaTimes className="w-4 h-4" /> : <FaBars className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className={`md:hidden border-t px-5 py-4 space-y-2 ${
            isLight
              ? 'bg-paper-bg border-paper-border text-paper-ink'
              : 'bg-studio-bg border-studio-border text-studio-text'
          }`}
        >
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => handleLinkClick(e, chapter.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`flex items-center justify-between py-2 border-b text-sm ${
                  isLight ? 'border-paper-border/60' : 'border-studio-border/60'
                } ${isActive ? 'text-crimson-bright font-semibold' : ''}`}
              >
                <span>{chapter.label}</span>
                <span className="font-mono text-xs opacity-70">{chapter.index}</span>
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
