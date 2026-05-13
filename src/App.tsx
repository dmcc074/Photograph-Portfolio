import { useState } from 'react';
import Header from './components/Header';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import styles from './App.module.css';

export default function App() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={styles.app}>
      <Header menuOpen={false} />
      <main className={styles.main} role="main">
        <Gallery
          activeIndex={activeIndex}
          hoveredIndex={hoveredIndex}
          onActivate={setActiveIndex}
          onHover={setHoveredIndex}
        />
      </main>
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
    </div>
  );
}
