import { useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Education from './components/sections/Education';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Achievements from './components/sections/Achievements';
import Creative from './components/sections/Creative';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import WaterBackground from './components/canvas/WaterBackground';
import LoadingScreen from './components/ui/LoadingScreen';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Allow the cinematic video to play out its sequence (swim loop + dive transition)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 6000);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return; // Don't start Lenis until loading is done

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isLoading]);

  return (
    <div className="relative min-h-screen bg-marine-950 text-pearl-100 selection:bg-aqua-500/30 selection:text-aqua-300">
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => console.log('Loading complete')} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* 3D Background */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <WaterBackground />
          </div>

          {/* Content Overlay */}
          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <Hero />
              <About />
              <Education />
              <Experience />
              <Projects />
              <Skills />
              <Achievements />
              <Creative />
              <Contact />
            </main>
            <Footer />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
