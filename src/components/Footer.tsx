import { motion } from 'framer-motion';
import styles from './Footer.module.css';

interface FooterProps {
  activeIndex: number | null;
  hoveredIndex: number | null;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function Footer({
  activeIndex,
  hoveredIndex,
  totalSlides,
  onPrev,
  onNext,
}: FooterProps) {
  const currentIndex = activeIndex ?? hoveredIndex ?? 0;
  const progress = ((currentIndex + 1) / totalSlides) * 100;

  const currentLabel = String(currentIndex + 1).padStart(2, '0');
  const totalLabel = String(totalSlides).padStart(2, '0');

  return (
    <footer className={styles.footer} role="contentinfo">
      {/* PREV — vertical text */}
      <button
        className={`${styles.edgeBtn} ${styles.prev}`}
        aria-label="Previous slide"
        onClick={onPrev}
      >
        <span className={styles.verticalText}>PREV</span>
      </button>

      {/* Left: copyright */}
      <span className={styles.copyright}>
        &copy; {new Date().getFullYear()} HUGINN
      </span>

      {/* Center: progress */}
      <div className={styles.progressWrapper} aria-label={`Slide ${currentLabel} of ${totalLabel}`}>
        <span className={styles.progressCount}>{currentLabel}</span>

        <div className={styles.progressTrack} role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={totalSlides}>
          <motion.div
            className={styles.progressBar}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          />
        </div>

        <span className={styles.progressCount}>{totalLabel}</span>
      </div>

      {/* Right: tagline */}
      <span className={styles.tagline}>Photography &amp; Film</span>

      {/* NEXT — vertical text */}
      <button
        className={`${styles.edgeBtn} ${styles.next}`}
        aria-label="Next slide"
        onClick={onNext}
      >
        <span className={styles.verticalText}>NEXT</span>
      </button>
    </footer>
  );
}
