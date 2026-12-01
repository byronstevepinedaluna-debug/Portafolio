import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CHAPTERS } from './data/chapters';
import { useActiveChapter } from './hooks/useActiveChapter';
import Navbar from './components/Navbar';
import ChapterRail from './components/ChapterRail';
import SnowTotoroBackground from './components/SnowTotoroBackground';
import ProfesorFunkoAvatar from './components/ProfesorFunkoAvatar';
import Home from './pages/Home';
import IdentitySection from './pages/IdentitySection';
import TechLab from './pages/TechLab';
import Timeline from './components/Timeline';
import Projects from './pages/Projects';
import Footer from './components/Footer';

export function App() {
  const { activeChapterId, activeChapter, scrollToChapter } = useActiveChapter(CHAPTERS);
  const [activeTechFilter, setActiveTechFilter] = useState('');
  const polarity = activeChapter?.polarity || 'dark';

  const handleSelectProjectTech = (techSlug, targetId) => {
    if (targetId === 'portafolio') {
      scrollToChapter('inicio');
      return;
    }
    if (targetId === 'trayectoria') {
      scrollToChapter('trayectoria');
      return;
    }
    setActiveTechFilter(techSlug);
    scrollToChapter('proyectos');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-studio-bg text-studio-text font-sans antialiased relative selection:bg-crimson/40">
        <SnowTotoroBackground />

        <Navbar
          activeChapterId={activeChapterId}
          polarity={polarity}
          onNavigate={scrollToChapter}
        />

        <ChapterRail
          chapters={CHAPTERS}
          activeChapterId={activeChapterId}
          polarity={polarity}
          onSelect={scrollToChapter}
        />

        <main className="relative z-10">
          <Home />
          <IdentitySection />
          <TechLab onSelectProjectTech={handleSelectProjectTech} />
          <Timeline />
          <Projects
            activeTechFilter={activeTechFilter}
            onClearFilter={() => setActiveTechFilter('')}
          />
        </main>

        <Footer />

        <ProfesorFunkoAvatar
          activeChapterId={activeChapterId}
          polarity={polarity}
          defaultOpen={false}
          onNavigate={scrollToChapter}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
