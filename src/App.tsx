import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import About from './components/About';
import Work from './components/Work';
import Contact from './components/Contact';
import styles from './App.module.css';
import { useRoute } from './router';

export default function App() {
  const { route } = useRoute();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={styles.app}>
      <Header menuOpen={false} />
      <main className={styles.main} role="main">
        <AnimatePresence mode="wait">
          {route === 'home' && (
            <Gallery
              key="home"
              activeIndex={activeIndex}
              hoveredIndex={hoveredIndex}
              onActivate={setActiveIndex}
              onHover={setHoveredIndex}
            />
          )}
          {route === 'about' && <About key="about" />}
          {route === 'work' && <Work key="work" />}
          {route === 'contact' && <Contact key="contact" />}
        </AnimatePresence>
      </main>
      {route === 'home' && (
        <Footer
          activeIndex={activeIndex}
          hoveredIndex={hoveredIndex}
          totalSlides={4}
          onPrev={() => {
            const current = activeIndex ?? hoveredIndex ?? 0;
            setActiveIndex((current - 1 + 4) % 4);
          }}
          onNext={() => {
            const current = activeIndex ?? hoveredIndex ?? 0;
            setActiveIndex((current + 1) % 4);
          }}
        />
      )}
    </div>
  );
}
