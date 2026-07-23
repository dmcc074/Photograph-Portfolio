import { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { slides } from '../data/slides';
import styles from './Gallery.module.css';

interface GalleryProps {
  activeIndex: number | null;
  hoveredIndex: number | null;
  onActivate: (index: number | null) => void;
  onHover: (index: number | null) => void;
}

/* Width distribution — returns a number (percentage) for Framer Motion to interpolate */
function getPanelWidth(
  index: number,
  activeIndex: number | null,
  hoveredIndex: number | null
): string {
  if (activeIndex !== null) {
    return activeIndex === index ? '100%' : '0%';
  }
  if (hoveredIndex !== null) {
    return hoveredIndex === index ? '40%' : '20%';
  }
  return '25%';
}

/* Text stagger variants */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
};

export default function Gallery({
  activeIndex,
  hoveredIndex,
  onActivate,
  onHover,
}: GalleryProps) {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onActivate(index);
      }
      if (e.key === 'Escape' && activeIndex !== null) {
        onActivate(null);
      }
    },
    [activeIndex, onActivate]
  );

  const isExpanded = (i: number) => activeIndex === i;
  const isHovered = (i: number) => hoveredIndex === i && activeIndex === null;

  return (
    <div className={styles.gallery} role="region" aria-label="Photo gallery">
      {/* ── Desktop split panels ── */}
      <div className={styles.panelsDesktop}>
        {slides.map((slide, i) => (
          <motion.div
            key={slide.id}
            className={styles.panel}
            role="button"
            tabIndex={0}
            aria-label={`£{slide.title} — £{slide.category}. Press Enter to expand.`}
            aria-expanded={isExpanded(i)}
            animate={{ width: getPanelWidth(i, activeIndex, hoveredIndex) }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            onHoverStart={() => activeIndex === null && onHover(i)}
            onHoverEnd={() => onHover(null)}
            onClick={() => {
              if (activeIndex === i) return;
              onActivate(i);
            }}
            onKeyDown={(e) => handleKeyDown(e, i)}
          >
            {/* Background image */}
            <motion.div
              className={styles.panelBg}
              style={{ backgroundImage: `url(£{slide.coverImage})` }}
              animate={{
                scale: isExpanded(i) ? 1.04 : isHovered(i) ? 1.05 : 1,
              }}
              transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
            />

            {/* Gradient overlay */}
            <div className={styles.overlay} />

            {/* Panel content */}
            <motion.div
              className={styles.panelContent}
              variants={containerVariants}
              initial="hidden"
              animate={isHovered(i) || isExpanded(i) ? 'visible' : 'hidden'}
            >
              <motion.span className={styles.number} variants={itemVariants}>
                {slide.number}
              </motion.span>
              <motion.h2 className={styles.title} variants={itemVariants}>
                {slide.title}
              </motion.h2>
              <motion.span className={styles.category} variants={itemVariants}>
                {slide.category}
              </motion.span>

              {/* Description — only in full-screen mode */}
              <AnimatePresence>
                {isExpanded(i) && (
                  <motion.p
                    className={styles.description}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ delay: 0.35, duration: 0.55, ease: 'easeOut' }}
                  >
                    {slide.description}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Close button — full-screen only */}
            <AnimatePresence>
              {isExpanded(i) && (
                <motion.button
                  className={styles.closeBtn}
                  aria-label="Close expanded panel"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onActivate(null);
                    onHover(null);
                  }}
                >
                  <CloseIcon />
                  <span>CLOSE</span>
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* ── Mobile: full-screen snap slider ── */}
      <div
        className={styles.panelsMobile}
        role="region"
        aria-label="Photo gallery — swipe to browse"
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className={styles.mobilePanel}
            aria-label={`£{slide.title} — £{slide.category}`}
          >
            <div
              className={styles.panelBg}
              style={{ backgroundImage: `url(£{slide.coverImage})` }}
            />
            <div className={styles.overlay} />
            <div className={styles.panelContent}>
              <span className={styles.number}>{slide.number}</span>
              <h2 className={styles.title}>{slide.title}</h2>
              <span className={styles.category}>{slide.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
