import React, { Suspense, lazy } from 'react';
import Header from './Header';
import BottomNavBar from './BottomNavBar';
import InfiniteCanvas from './InfiniteCanvas';
import Hero from './Hero';
import AboutMe from './AboutMe';
import Experience from './Experience';
import Work from './Work';
import Achievements from './Achievements';
import Contact from './Contact';
import SEO from './SEO';
import { useSEO } from '../hooks/useSEO';

const HelicopterScene = lazy(() => import('./HelicopterScene'));

const CanvasHome = () => {
  const [canvasPosition, setCanvasPosition] = React.useState(null);
  const [scale, setScale] = React.useState(typeof window !== 'undefined' && window.innerWidth < 768 ? 0.8 : 1);
  const [currentSection, setCurrentSection] = React.useState('hero');

  // Set Homepage SEO
  useSEO({
      title: 'Jai Tej | Product Designer & UX/UI Designer Portfolio',
      description: 'Jai Tej is a Product Designer and UX/UI Designer specializing in enterprise SaaS, AI products, and design systems. View Jai Tej’s design portfolio and case studies at jaidesigner.netlify.app.',
      url: 'https://jaidesigner.netlify.app/'
  });

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.1, 2));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.1, 0.5));
  const handleZoomReset = () => {
    setScale(1);
  };

  // Define positions for canvas sections.
  // We use large absolute pixel distances for X to ensure sections never overlap,
  // even if they contain wide content. The canvas will simply pan to these coordinates.
  const ABOUT_POS_X = 1500;
  const ABOUT_POS_Y = typeof window !== 'undefined' ? window.innerHeight * 1.1 : 800;

  const EXPERIENCE_POS_X = 0;
  const EXPERIENCE_POS_Y = typeof window !== 'undefined' ? window.innerHeight * 2.2 : 1600;

  const WORK_POS_X = -1500;
  const WORK_POS_Y = typeof window !== 'undefined' ? window.innerHeight * 3.3 : 2400;
  const WORK_SECTION_HEIGHT = '100vh'; // Customize viewport height for Work section

  const ACHIEVEMENTS_POS_X = 1500;
  const ACHIEVEMENTS_POS_Y = typeof window !== 'undefined' ? window.innerHeight * 3.3 : 2400;

  const CONTACT_POS_X = 3500;
  const CONTACT_POS_Y = typeof window !== 'undefined' ? window.innerHeight * 1.1 : 800;
  const CONTACT_SECTION_HEIGHT = '100vh'; // Customize viewport height for Contact section

  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const trigger = Date.now();

      if (hash === '#about') {
        setCanvasPosition({ x: -ABOUT_POS_X, y: -ABOUT_POS_Y, trigger });
        setCurrentSection('about');
      } else if (hash === '#experience') {
        setCanvasPosition({ x: -EXPERIENCE_POS_X, y: -EXPERIENCE_POS_Y, trigger });
        setCurrentSection('experience');
      } else if (hash === '#work') {
        setCanvasPosition({ x: -WORK_POS_X, y: -WORK_POS_Y, trigger });
        setCurrentSection('work');
      } else if (hash === '#achievements') {
        setCanvasPosition({ x: -ACHIEVEMENTS_POS_X, y: -ACHIEVEMENTS_POS_Y, trigger });
        setCurrentSection('achievements');
      } else if (hash === '#contact') {
        setCanvasPosition({ x: -CONTACT_POS_X, y: -CONTACT_POS_Y, trigger });
        setCurrentSection('contact');
      } else {
        setCanvasPosition({ x: 0, y: 0, trigger });
        setCurrentSection('hero');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [ABOUT_POS_X, ABOUT_POS_Y, EXPERIENCE_POS_X, EXPERIENCE_POS_Y]);

  const resetToHero = () => {
    setCanvasPosition({ x: 0, y: 0 });
  };

  const handleNavigation = (hashId) => {
    const trigger = Date.now();

    if (hashId === '#about') {
      setCanvasPosition({ x: -ABOUT_POS_X, y: -ABOUT_POS_Y, trigger });
      setCurrentSection('about');
    } else if (hashId === '#experience') {
      setCanvasPosition({ x: -EXPERIENCE_POS_X, y: -EXPERIENCE_POS_Y, trigger });
      setCurrentSection('experience');
    } else if (hashId === '#work') {
      setCanvasPosition({ x: -WORK_POS_X, y: -WORK_POS_Y, trigger });
      setCurrentSection('work');
    } else if (hashId === '#achievements') {
      setCanvasPosition({ x: -ACHIEVEMENTS_POS_X, y: -ACHIEVEMENTS_POS_Y, trigger });
      setCurrentSection('achievements');
    } else if (hashId === '#contact') {
      setCanvasPosition({ x: -CONTACT_POS_X, y: -CONTACT_POS_Y, trigger });
      setCurrentSection('contact');
    } else {
      setCanvasPosition({ x: 0, y: 0, trigger });
      setCurrentSection('hero');
    }
  };

  const getSEOProps = () => {
    switch (currentSection) {
      case 'about':
        return { title: 'About Me', description: 'Learn more about Jai, a passionate Product Designer.' };
      case 'experience':
        return { title: 'Experience', description: 'Explore my professional journey and timeline.' };
      case 'work':
        return { title: 'My Work', description: 'A showcase of my recent design projects and case studies.' };
      case 'achievements':
        return { title: 'Achievements', description: 'Hackathon wins and certifications earned by Jai Tej.' };
      case 'contact':
        return { title: 'Contact', description: 'Get in touch with me for collaborations and opportunities.' };
      default:
        return { title: 'Jai | Product Designer', description: 'Portfolio of Jai, a Product Designer specializing in creating intuitive and beautiful digital experiences.' };
    }
  };

  const seoProps = getSEOProps();

  return (
    <div className="h-screen w-full relative selection:bg-yellow-200 selection:text-black overflow-hidden">
      <SEO {...seoProps} />
      {/* Fixed UI Overlays - Kept OUTSIDE the canvas so they don't move */}
      <Header onReset={resetToHero} />
      <BottomNavBar
        onNavigate={handleNavigation}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onZoomReset={handleZoomReset}
        currentScale={scale}
      />
      <Suspense fallback={null}>
        <HelicopterScene />
      </Suspense>

      <InfiniteCanvas targetPosition={canvasPosition} scale={scale}>

        <main className="w-full h-full relative z-0 flex items-center justify-center">
          <Hero />
        </main>

        {/* About Me Section */}
        <div
          className="absolute z-10 w-full flex justify-center pointer-events-none"
          style={{
            left: ABOUT_POS_X,
            top: ABOUT_POS_Y,
            height: '100vh',
            alignItems: 'center',
            display: 'flex'
          }}
        >
          <div className="pointer-events-auto w-full flex justify-center">
            <AboutMe />
          </div>
        </div>

        {/* Experience Section */}
        <div
          className="absolute z-10 w-full flex justify-center pointer-events-none"
          style={{
            left: EXPERIENCE_POS_X,
            top: EXPERIENCE_POS_Y,
            height: '100vh',
            alignItems: 'center',
            display: 'flex'
          }}
        >
          <div className="pointer-events-auto w-full flex justify-center">
            <Experience />
          </div>
        </div>

        {/* Work Section */}
        <div
          className="absolute z-10 w-full flex justify-center pointer-events-none"
          style={{
            left: WORK_POS_X,
            top: WORK_POS_Y,
            height: WORK_SECTION_HEIGHT,
            alignItems: 'center',
            display: 'flex'
          }}
        >
          <div className="pointer-events-auto w-full flex justify-center">
            <Work />
          </div>
        </div>

        {/* Achievements Section */}
        <div
          className="absolute z-10 w-full flex justify-center pointer-events-none"
          style={{
            left: ACHIEVEMENTS_POS_X,
            top: ACHIEVEMENTS_POS_Y,
            height: '100vh',
            alignItems: 'center',
            display: 'flex'
          }}
        >
          <div className="pointer-events-auto w-full flex justify-center">
            <Achievements />
          </div>
        </div>

        {/* Contact Section */}
        <div
          className="absolute z-10 w-full flex justify-center pointer-events-none"
          style={{
            left: CONTACT_POS_X,
            top: CONTACT_POS_Y,
            height: CONTACT_SECTION_HEIGHT,
            alignItems: 'center',
            display: 'flex'
          }}
        >
          <div className="pointer-events-auto w-full flex justify-center">
            <Contact />
          </div>
        </div>

      </InfiniteCanvas>
    </div>
  );
}

export default CanvasHome;
