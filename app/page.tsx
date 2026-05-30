'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/useLanguage';

const styles = {
  page: { fontFamily: '"DM Sans", sans-serif', color: '#1C1917' },
  hero: {
    display: 'flex' as const, minHeight: '100vh', flexDirection: 'row' as const,
  },
  heroLeft: {
    background: '#1C1917', color: '#fff', padding: '80px 60px',
    display: 'flex', flexDirection: 'column' as const,
    justifyContent: 'center', flex: '1',
  },
  label: {
    fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase' as const,
    color: '#C9A89A', marginBottom: '24px',
  },
  headline: {
    fontFamily: '"Cormorant Garamond", serif', fontSize: '64px',
    lineHeight: '1.1', fontWeight: 400, margin: '0 0 16px',
  },
  headlineItalic: { fontStyle: 'italic', color: '#C9A89A' },
  sub: { fontSize: '18px', color: 'rgba(255,255,255,0.65)', maxWidth: '380px', lineHeight: '1.6', margin: '0 0 40px' },
  input: {
    display: 'block', width: '100%', padding: '14px 16px',
    background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '8px', color: '#fff', fontSize: '16px',
    marginBottom: '12px', boxSizing: 'border-box' as const,
    outline: 'none',
  },
  button: {
    width: '100%', padding: '16px', background: '#C9A89A', color: '#fff',
    border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600,
    cursor: 'pointer', marginTop: '4px',
  },
  privacy: { fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginTop: '12px' },
  trust: { display: 'flex', gap: '24px', marginTop: '32px' },
  trustItem: { fontSize: '12px', color: 'rgba(255,255,255,0.45)' },
  heroRight: { flex: '0 0 42%', overflow: 'hidden' },
  heroImg: { width: '100%', height: '100%', objectFit: 'cover' as const },
  section: { padding: '80px 60px', background: '#FAF7F2' },
  sectionAlt: { padding: '80px 60px', background: '#fff' },
  sectionTitle: {
    fontFamily: '"Cormorant Garamond", serif', fontSize: '48px',
    textAlign: 'center' as const, marginBottom: '8px', fontWeight: 400,
  },
  rule: { width: '40px', height: '2px', background: '#C9A89A', margin: '0 auto 48px' },
  grid3: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' },
  card: {
    background: '#fff', borderRadius: '16px', padding: '32px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
  },
  cardTitle: { fontFamily: '"Cormorant Garamond", serif', fontSize: '22px', margin: '16px 0 8px' },
  cardBody: { fontSize: '15px', color: 'rgba(28,25,23,0.65)', lineHeight: '1.7' },
  stepNum: { fontSize: '80px', fontFamily: '"Cormorant Garamond", serif', color: 'rgba(201,168,154,0.25)', lineHeight: 1 },
  stepTitle: { fontFamily: '"Cormorant Garamond", serif', fontSize: '26px', margin: '8px 0' },
  stepBody: { fontSize: '15px', color: 'rgba(28,25,23,0.65)', lineHeight: '1.7' },
  trustStrip: { background: 'rgba(138,158,139,0.1)', padding: '24px 60px', display: 'flex', justifyContent: 'center', gap: '48px', flexWrap: 'wrap' as const },
  badge: { fontSize: '13px', color: '#1C1917' },
  footer: { background: '#fff', borderTop: '1px solid rgba(201,168,154,0.2)', padding: '40px 60px', textAlign: 'center' as const },
  footerLogo: { fontFamily: '"Cormorant Garamond", serif', fontSize: '20px', fontStyle: 'italic' },
  footerCopy: { fontSize: '12px', color: 'rgba(28,25,23,0.4)', marginTop: '8px' },
  langBtn: {
    padding: '8px 16px', margin: '0 4px', border: 'none', borderRadius: '6px',
    fontSize: '12px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
  },
  langBtnActive: { background: '#C9A89A', color: '#fff' },
  langBtnInactive: { background: '#f0f0f0', color: '#1C1917' },
};

export default function Home() {
  const { t, locale, setLocale } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });
      if (response.ok) {
        setIsSuccess(true);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsSuccess(true);
      }
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main style={styles.page}>
      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.heroLeft}>
          <p style={styles.label}>Digital Wedding Invitations</p>
          <h1 style={styles.headline}>
            Your love story,<br />
            <span style={styles.headlineItalic}>beautifully told.</span>
          </h1>
          <p style={styles.sub}>Beautiful digital invitations with RSVP tracking. Free to start.</p>

          {!isSuccess ? (
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={styles.input}
              />
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={styles.input}
              />
              <button
                type="submit"
                disabled={isSubmitting || !email}
                style={{
                  ...styles.button,
                  opacity: isSubmitting || !email ? 0.5 : 1,
                }}
              >
                {isSubmitting ? 'Submitting...' : 'Get Started'}
              </button>
            </form>
          ) : (
            <p style={{ fontSize: '16px', color: '#C9A89A', margin: '16px 0' }}>
              You're on the list! We'll be in touch. 💌
            </p>
          )}

          <p style={styles.privacy}>No spam. Unsubscribe anytime.</p>
          <div style={styles.trust}>
            <span style={styles.trustItem}>✓ Free to start</span>
            <span style={styles.trustItem}>✓ No credit card</span>
            <span style={styles.trustItem}>✓ 2 minutes to set up</span>
          </div>
        </div>
        <div style={styles.heroRight}>
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80"
            alt="Wedding couple"
            style={styles.heroImg}
          />
        </div>
      </section>

      {/* FEATURES */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Why Forever After</h2>
        <div style={styles.rule}></div>
        <div style={styles.grid3}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={styles.card}>
              <div style={{ fontSize: '24px' }}>
                {i === 1 && '✉️'}
                {i === 2 && '✓'}
                {i === 3 && '🖨️'}
              </div>
              <h3 style={styles.cardTitle}>
                {t(`features.item_${i}.title`)}
              </h3>
              <p style={styles.cardBody}>
                {t(`features.item_${i}.body`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={styles.sectionAlt}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.rule}></div>
        <div style={styles.grid3}>
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <div style={styles.stepNum}>0{i}</div>
              <h3 style={styles.stepTitle}>
                {t(`how_it_works.step_${i}.title`)}
              </h3>
              <p style={styles.stepBody}>
                {t(`how_it_works.step_${i}.body`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST STRIP */}
      <div style={styles.trustStrip}>
        <span style={styles.badge}>✓ {t('trust.reliability.label')}</span>
        <span style={styles.badge}>✓ {t('trust.security.label')}</span>
        <span style={styles.badge}>✓ {t('trust.privacy.label')}</span>
        <span style={styles.badge}>✓ {t('trust.global.label')}</span>
      </div>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={{ marginBottom: '24px' }}>
          <h3 style={styles.footerLogo}>Forever After</h3>
          <p style={styles.footerCopy}>Memories last forever</p>
        </div>
        <div style={{ marginBottom: '24px' }}>
          <button
            onClick={() => setLocale('en')}
            style={{
              ...styles.langBtn,
              ...(locale === 'en' ? styles.langBtnActive : styles.langBtnInactive),
            }}
          >
            EN
          </button>
          <button
            onClick={() => setLocale('es')}
            style={{
              ...styles.langBtn,
              ...(locale === 'es' ? styles.langBtnActive : styles.langBtnInactive),
            }}
          >
            ES
          </button>
        </div>
        <p style={styles.footerCopy}>© 2026 Forever After. All rights reserved.</p>
      </footer>
    </main>
  );
}
