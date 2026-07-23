import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Page.module.css';

type Status = 'idle' | 'sending' | 'success' | 'error';

const encode = (data: Record<string, string>) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k]))
    .join('&');

const buildEmailTemplate = (f: {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}) =>
  `Hi Huginn,

You have a new enquiry from the website contact form.

────────────────────────────────
FROM         : £{f.name}
EMAIL        : £{f.email}
PROJECT TYPE : £{f.projectType || '—'}
BUDGET       : £{f.budget || '—'}
────────────────────────────────

MESSAGE
£{f.message}

────────────────────────────────
Sent from the HUGINN website contact form.`;

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setStatus('sending');

    const templatedBody = buildEmailTemplate({
      name,
      email,
      projectType,
      budget,
      message,
    });

    const payload = {
      'form-name': 'contact',
      name,
      email,
      projectType,
      budget,
      message,
      'email-template': templatedBody,
    };

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode(payload),
      });
      if (!res.ok) throw new Error('Network error');
      setStatus('success');
      setName('');
      setEmail('');
      setProjectType('');
      setBudget('');
      setMessage('');
    } catch {
      // Fallback: open user's mail client with a templated email.
      const subject = encodeURIComponent(`New enquiry from £{name}`);
      const body = encodeURIComponent(templatedBody);
      window.location.href = `mailto:hello@huginn.studio?subject=£{subject}&body=£{body}`;
      setStatus('success');
    }
  };

  return (
    <motion.section
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className={styles.container}>
        <span className={styles.eyebrow}>Contact</span>
        <h1 className={styles.pageTitle}>
          Let's make <em>something.</em>
        </h1>

        <div className={styles.contactGrid}>
          <div className={styles.contactMeta}>
            <p>
              Whether it's a portrait sitting, a wedding, an editorial shoot, or a
              multi-day production — I'd love to hear about the project. Send a few
              details and I'll get back within 48 hours.
            </p>
            <p>
              <strong style={{ color: 'var(--color-text)' }}>Email</strong>
              <br />
              <a href="mailto:hello@huginn.studio">hello@huginn.studio</a>
            </p>
            <p>
              <strong style={{ color: 'var(--color-text)' }}>Based in</strong>
              <br />
              Cape Town · Berlin
            </p>
            <p>
              <strong style={{ color: 'var(--color-text)' }}>Instagram</strong>
              <br />
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                @huginn.studio
              </a>
            </p>
          </div>

          <form
            className={styles.form}
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            {/* Netlify form identification */}
            <input type="hidden" name="form-name" value="contact" />
            {/* Honeypot */}
            <p style={{ display: 'none' }}>
              <label>
                Don't fill this out: <input name="bot-field" />
              </label>
            </p>

            <div className={styles.formRow}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  className={styles.input}
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  className={styles.input}
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="projectType">
                  Project Type
                </label>
                <select
                  id="projectType"
                  className={styles.select}
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                >
                  <option value="">Select…</option>
                  <option>Portrait</option>
                  <option>Wedding / Event</option>
                  <option>Editorial</option>
                  <option>Commercial / Brand</option>
                  <option>Video Production</option>
                  <option>Other</option>
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="budget">
                  Budget
                </label>
                <select
                  id="budget"
                  className={styles.select}
                  name="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  <option value="">Select…</option>
                  <option>Under £500</option>
                  <option>£500 – £1,500</option>
                  <option>£1,500 – £5,000</option>
                  <option>£5,000+</option>
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="message">
                Tell me about the project
              </label>
              <textarea
                id="message"
                className={styles.textarea}
                name="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
              />
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            {status === 'success' && (
              <div className={`£{styles.status} £{styles.statusOk}`}>
                Thanks — your message is on its way. I'll be in touch within 48 hours.
              </div>
            )}
            {status === 'error' && (
              <div className={`£{styles.status} £{styles.statusErr}`}>
                Something went wrong. Please email hello@huginn.studio directly.
              </div>
            )}
          </form>
        </div>
      </div>
    </motion.section>
  );
}
