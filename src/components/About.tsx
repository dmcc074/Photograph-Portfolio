import { motion } from 'framer-motion';
import styles from './Page.module.css';

const equipment = [
  { label: 'Sony A7 IV', meta: 'Body' },
  { label: 'Sony FX3', meta: 'Cinema' },
  { label: 'Sony 24-70mm f/2.8 GM II', meta: 'Zoom' },
  { label: 'Sony 85mm f/1.4 GM', meta: 'Prime' },
  { label: 'Sony 16-35mm f/2.8 GM', meta: 'Wide' },
  { label: 'DJI RS 3 Pro', meta: 'Gimbal' },
  { label: 'DJI Mavic 3 Pro', meta: 'Drone' },
  { label: 'Godox AD200 Pro (x2)', meta: 'Lighting' },
  { label: 'Rode Wireless Pro', meta: 'Audio' },
  { label: 'DaVinci Resolve Studio', meta: 'Grade' },
];

const rates = [
  {
    name: 'Portrait Session',
    price: '£350',
    unit: '/ session',
    desc: 'A 90-minute shoot in a location of your choice. Perfect for headshots, personal branding, or creative portraits.',
    includes: ['~30 edited hi-res images', '2 outfit changes', 'Online gallery delivery'],
  },
  {
    name: 'Event Coverage',
    price: '£150',
    unit: '/ hour',
    desc: 'Weddings, launches, conferences, and private events. Documentary-style coverage with an eye for the quiet moments.',
    includes: ['Full-resolution edited gallery', 'Highlight reel option', '48-hour teaser turnaround'],
  },
  {
    name: 'Video Production',
    price: 'From £1,200',
    unit: '/ project',
    desc: 'Brand films, promotional videos, and short documentaries. Full-service pre-production through final grade.',
    includes: ['4K delivery', 'Colour grade & sound mix', 'Two rounds of revisions'],
  },
];

export default function About() {
  return (
    <motion.section
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className={styles.container}>
        <span className={styles.eyebrow}>About</span>
        <h1 className={styles.pageTitle}>
          Storyteller behind <em>the lens.</em>
        </h1>

        <div className={styles.aboutGrid}>
          <div className={styles.headshotWrap}>
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=80&fit=crop"
              alt="Headshot"
              className={styles.headshot}
              loading="lazy"
            />
          </div>

          <div>
            <div className={styles.body}>
              <p>
                I'm a photographer and cinematographer based between Cape Town and Berlin,
                working with brands, publications, and private clients to tell honest,
                atmospheric stories. My approach leans on natural light, patient
                composition, and the small human details most cameras miss.
              </p>
              <p>
                Over the last eight years I've shot for editorial, weddings, product
                campaigns, and long-form documentaries — always chasing the same thing:
                a frame that feels like it belongs to a memory, not a moment.
              </p>
              <p>
                When I'm not shooting I'm usually scouting a coastline, colour-grading
                until sunrise, or arguing about the best film emulsion.
              </p>
            </div>
          </div>
        </div>

        <h2 className={styles.sectionTitle}>Equipment</h2>
        <div className={styles.grid2}>
          <ul className={styles.list}>
            {equipment.slice(0, 5).map((e) => (
              <li key={e.label}>
                <span className={styles.listLabel}>{e.label}</span>
                <span className={styles.listMeta}>{e.meta}</span>
              </li>
            ))}
          </ul>
          <ul className={styles.list}>
            {equipment.slice(5).map((e) => (
              <li key={e.label}>
                <span className={styles.listLabel}>{e.label}</span>
                <span className={styles.listMeta}>{e.meta}</span>
              </li>
            ))}
          </ul>
        </div>

        <h2 className={styles.sectionTitle} style={{ marginTop: 80 }}>
          Rates
        </h2>
        <p className={styles.body} style={{ marginBottom: 8 }}>
          Every project is different — the numbers below are a starting point. For
          bespoke briefs or multi-day productions, get in touch for a custom quote.
        </p>

        <div className={styles.rateGrid}>
          {rates.map((r) => (
            <div key={r.name} className={styles.rateCard}>
              <div className={styles.rateName}>{r.name}</div>
              <div className={styles.ratePrice}>
                {r.price}
                <small>{r.unit}</small>
              </div>
              <p className={styles.rateDesc}>{r.desc}</p>
              <ul className={styles.rateIncludes}>
                {r.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
