import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Header.module.css';

interface HeaderProps {
  menuOpen: boolean;
}

const navLinks = ['HOME', 'ABOUT', 'WORK', 'CONTACT'];

export default function Header({ menuOpen: _menuOpen }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={styles.header} role="banner">
      {/* Logo */}
      <a href="/" className={styles.logo} aria-label="HUGINN — Home">
        HUGINN
      </a>

      {/* Desktop nav */}
      <nav className={styles.nav} aria-label="Primary navigation">
        {navLinks.map((link) => (
          <a key={link} href="#" className={styles.navLink}>
            {link}
          </a>
        ))}
      </nav>

      {/* Right controls */}
      <div className={styles.controls}>
        <button
          className={styles.iconBtn}
          aria-label="Search"
          title="Search"
        >
          <SearchIcon />
        </button>

        {/* Hamburger — mobile only */}
        <button
          className={styles.hamburger}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className={`${styles.bar} ${mobileOpen ? styles.barOpen1 : ''}`} />
          <span className={`${styles.bar} ${mobileOpen ? styles.barOpen2 : ''}`} />
          <span className={`${styles.bar} ${mobileOpen ? styles.barOpen3 : ''}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className={styles.mobileNav}
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link}
                href="#"
                className={styles.mobileNavLink}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.28 }}
              >
                {link}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
