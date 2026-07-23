import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Header.module.css';
import { useRoute, Route } from '../router';

interface HeaderProps {
  menuOpen: boolean;
}

const navLinks: { label: string; route: Route }[] = [
  { label: 'HOME', route: 'home' },
  { label: 'ABOUT', route: 'about' },
  { label: 'WORK', route: 'work' },
  { label: 'CONTACT', route: 'contact' },
];

export default function Header({ menuOpen: _menuOpen }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { route, navigate } = useRoute();

  const go = (r: Route, e: React.MouseEvent) => {
    e.preventDefault();
    navigate(r);
    setMobileOpen(false);
  };

  return (
    <header className={styles.header} role="banner">
      <a
        href="/"
        className={styles.logo}
        aria-label="HUGINN — Home"
        onClick={(e) => go('home', e)}
      >
        HUGINN
      </a>

      <nav className={styles.nav} aria-label="Primary navigation">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.route === 'home' ? '/' : `/${link.route}`}
            className={styles.navLink}
            aria-current={route === link.route ? 'page' : undefined}
            style={route === link.route ? { color: 'var(--color-text)' } : undefined}
            onClick={(e) => go(link.route, e)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className={styles.controls}>
        <button
          className={styles.iconBtn}
          aria-label="Search"
          title="Search"
        >
          <SearchIcon />
        </button>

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
                key={link.label}
                href={link.route === 'home' ? '/' : `/${link.route}`}
                className={styles.mobileNavLink}
                onClick={(e) => go(link.route, e)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.28 }}
              >
                {link.label}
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
