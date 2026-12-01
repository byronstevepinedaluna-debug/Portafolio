import { FaGithub, FaLinkedin, FaBriefcase, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { CHAPTERS } from '../data/chapters';

export default function Footer({ polarity = 'dark', onNavigate }) {
  const year = new Date().getFullYear();
  const isLight = polarity === 'light';

  const handleNav = (event, id) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(id);
    }
  };

  return (
    <footer
      className={`border-t transition-colors duration-300 ${
        isLight
          ? 'bg-paper-bg text-paper-ink border-paper-border'
          : 'bg-studio-bg text-studio-text border-studio-border'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-current/10">
          <div className="space-y-1.5">
            <a
              href="#inicio"
              onClick={(e) => handleNav(e, 'inicio')}
              className="font-display text-2xl font-extrabold tracking-tight inline-block"
            >
              ByronSteve<span className="text-crimson-bright">.</span>
            </a>
            <p className={`text-xs max-w-md ${isLight ? 'text-paper-muted' : 'text-studio-muted'}`}>
              Perito en Computación · Fundación Kinal (Guatemala, noviembre de 2026). Full Stack, Gemini IA y video en código.
            </p>
          </div>

          <nav aria-label="Navegación de pie de página" className="flex flex-wrap gap-x-5 gap-y-2">
            {CHAPTERS.map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => handleNav(e, chapter.id)}
                className={`font-mono text-xs uppercase tracking-wider hover:text-crimson-bright transition-colors ${
                  isLight ? 'text-paper-muted' : 'text-studio-muted'
                }`}
              >
                {chapter.index} · {chapter.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <a
              href="mailto:byronstevepinedaluna@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-crimson-bright transition-colors"
            >
              <FaEnvelope className="w-3.5 h-3.5 text-crimson-bright" /> Correo
            </a>
            <a
              href="tel:+50236989854"
              className="inline-flex items-center gap-1.5 hover:text-crimson-bright transition-colors"
            >
              <FaPhoneAlt className="w-3 h-3 text-crimson-bright" /> +502 3698 9854
            </a>
            <a
              href="https://github.com/byronstevepinedaluna-debug"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-crimson-bright transition-colors"
            >
              <FaGithub className="w-3.5 h-3.5" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/byron-steve-pineda-luna-481508358/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-crimson-bright transition-colors"
            >
              <FaLinkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
            <a
              href="https://candidato.gt.computrabajo.com/candidate/home"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-crimson-bright transition-colors"
            >
              <FaBriefcase className="w-3 h-3" /> Computrabajo
            </a>
          </div>
        </div>

        <div
          className={`pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] ${
            isLight ? 'text-paper-muted' : 'text-studio-muted'
          }`}
        >
          <span>© {year} Byron Steve Pineda Luna · Guatemala</span>
          <span>Arquitectura por fases · React 19 · Remotion 4</span>
        </div>
      </div>
    </footer>
  );
}
