import { motion } from 'framer-motion';
import styles from './Work.module.css';

interface ProjectImage {
  src: string;
  /** Layout slot in the asymmetric cluster: 'hero' | 'tall' | 'wide' | 'small' */
  role: 'hero' | 'tall' | 'wide' | 'small';
}

interface Project {
  title: string;
  category: string;
  year: string;
  location?: string;
  /** Alternate the collage layout — 'A' hero-left, 'B' hero-right, 'C' hero-center. */
  layout: 'A' | 'B' | 'C';
  images: ProjectImage[];
}

const projects: Project[] = [
  {
    title: 'West Coast',
    category: 'Travel',
    year: '2025',
    location: 'California, USA',
    layout: 'A',
    images: [
      { src: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1400&q=80&fit=crop', role: 'hero' },
      { src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80&fit=crop', role: 'wide' },
      { src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=900&q=80&fit=crop', role: 'small' },
    ],
  },
  {
    title: 'Silent Portrait',
    category: 'Portrait',
    year: '2025',
    location: 'Berlin Studio',
    layout: 'B',
    images: [
      { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1400&q=80&fit=crop', role: 'hero' },
      { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=80&fit=crop', role: 'tall' },
      { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80&fit=crop', role: 'small' },
    ],
  },
  {
    title: 'Alpine Solitude',
    category: 'Landscape',
    year: '2024',
    location: 'Swiss Alps',
    layout: 'C',
    images: [
      { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=80&fit=crop', role: 'hero' },
      { src: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=900&q=80&fit=crop', role: 'wide' },
      { src: 'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=900&q=80&fit=crop', role: 'small' },
    ],
  },
  {
    title: 'Beautiful Venice',
    category: 'Travel',
    year: '2024',
    location: 'Venice, Italy',
    layout: 'A',
    images: [
      { src: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=1400&q=80&fit=crop', role: 'hero' },
      { src: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=900&q=80&fit=crop', role: 'wide' },
      { src: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=900&q=80&fit=crop', role: 'small' },
    ],
  },
  {
    title: 'Coastal Drift',
    category: 'Editorial',
    year: '2023',
    location: 'Portugal',
    layout: 'B',
    images: [
      { src: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=1400&q=80&fit=crop', role: 'hero' },
      { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80&fit=crop', role: 'tall' },
      { src: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=900&q=80&fit=crop', role: 'small' },
    ],
  },
  {
    title: 'Neon Dystopia',
    category: 'Urban',
    year: '2023',
    location: 'Tokyo, Japan',
    layout: 'C',
    images: [
      { src: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=1400&q=80&fit=crop', role: 'hero' },
      { src: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=900&q=80&fit=crop', role: 'wide' },
      { src: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=900&q=80&fit=crop', role: 'small' },
    ],
  },
];

const clusterVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const tileVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function Work() {
  return (
    <motion.section
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <div className={styles.intro}>
        <span className={styles.eyebrow}>Portfolio — 2023 / 2025</span>
        <h1 className={styles.pageTitle}>
          Selected <em>projects.</em>
        </h1>
        <p className={styles.introBody}>
          Photography that feels like a road trip on an open highway — wild, untamed,
          and full of heart. A cross-section of recent work across editorial, brand,
          landscape, and personal frames.
        </p>
      </div>

      <div className={styles.projects}>
        {projects.map((p, idx) => (
          <motion.article
            key={p.title}
            className={`${styles.project} ${styles[`layout${p.layout}`]}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={clusterVariants}
            aria-label={`${p.title} — ${p.category}, ${p.year}`}
          >
            <div className={styles.meta}>
              <span className={styles.projectNum}>
                {String(idx + 1).padStart(2, '0')} /
              </span>
              <h2 className={styles.projectTitle}>{p.title}</h2>
              <span className={styles.projectSub}>
                {p.category} · {p.year}
                {p.location ? ` · ${p.location}` : ''}
              </span>
            </div>

            {p.images.map((img, i) => (
              <motion.div
                key={img.src}
                className={`${styles.tile} ${styles[`tile${img.role.charAt(0).toUpperCase()}${img.role.slice(1)}`]} ${styles[`slot${i + 1}`]}`}
                variants={tileVariants}
              >
                <div
                  className={styles.tileImg}
                  style={{ backgroundImage: `url(${img.src})` }}
                  role="img"
                  aria-label={`${p.title} — image ${i + 1}`}
                />
              </motion.div>
            ))}
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
