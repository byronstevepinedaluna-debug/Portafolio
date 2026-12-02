import { Suspense, lazy, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { CHAPTERS } from './data/chapters';
import { useActiveChapter } from './hooks/useActiveChapter';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import Navbar from './components/Navbar';
import ChapterRail from './components/ChapterRail';
import PhaseStepper from './components/PhaseStepper';
import SnowTotoroBackground from './components/SnowTotoroBackground';
import ProfesorFunkoAvatar from './components/ProfesorFunkoAvatar';
import Home from './pages/Home';
import IdentitySection from './pages/IdentitySection';
import Timeline from './components/Timeline';
import Projects from './pages/Projects';
import ContactSection from './pages/ContactSection';
import Footer from './components/Footer';

const TechLab = lazy(() => import('./pages/TechLab'));

export function App() {
  const { activeChapterId, activeChapter, selectChapter } = useActiveChapter(CHAPTERS);
  const [activeTechFilter, setActiveTechFilter] = useState('');
  const prefersReducedMotion = usePrefersReducedMotion();
  const polarity = activeChapter?.polarity || 'dark';
  const isLight = polarity === 'light';

  const handleSelectProjectTech = (techSlug, targetId) => {
    if (targetId === 'portafolio') {
      selectChapter('inicio');
      return;
    }
    if (targetId === 'trayectoria') {
      selectChapter('trayectoria');
      return;
    }
    setActiveTechFilter(techSlug);
    selectChapter('proyectos');
  };

  const renderActiveChapter = () => {
    switch (activeChapterId) {
      case 'sobre-mi':
        return <IdentitySection onNavigate={selectChapter} />;
      case 'tecnologias':
        return (
          <Suspense
            fallback={
              <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-24 font-mono text-xs uppercase tracking-[0.2em] text-studio-muted">
                Cargando laboratorio interactivo…
              </div>
            }
          >
            <TechLab onSelectProjectTech={handleSelectProjectTech} />
          </Suspense>
        );
      case 'trayectoria':
        return <Timeline />;
      case 'proyectos':
        return (
          <Projects
            activeTechFilter={activeTechFilter}
            onClearFilter={() => setActiveTechFilter('')}
          />
        );
      case 'contacto':
        return <ContactSection />;
      case 'inicio':
      default:
        return <Home onNavigate={selectChapter} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen flex flex-col font-sans antialiased relative selection:bg-crimson/40 transition-colors duration-300 ${
          isLight ? 'bg-paper-bg text-paper-ink' : 'bg-studio-bg text-studio-text'
        }`}
      >
        <SnowTotoroBackground />

        <Navbar
          activeChapterId={activeChapterId}
          polarity={polarity}
          onNavigate={selectChapter}
        />

        <ChapterRail
          chapters={CHAPTERS}
          activeChapterId={activeChapterId}
          polarity={polarity}
          onSelect={selectChapter}
        />

        <main className="relative z-10 flex-1">
          <motion.div
            key={activeChapterId}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderActiveChapter()}
          </motion.div>
        </main>

        <div className="relative z-10">
          <PhaseStepper
            chapters={CHAPTERS}
            activeChapterId={activeChapterId}
            polarity={polarity}
            onSelect={selectChapter}
          />
          <Footer polarity={polarity} onNavigate={selectChapter} />
        </div>

        <ProfesorFunkoAvatar
          activeChapterId={activeChapterId}
          polarity={polarity}
          defaultOpen={false}
          onNavigate={selectChapter}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
