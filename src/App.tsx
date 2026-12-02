import { ArrowRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BRAND } from './config/brand';
import { useTranslation } from './i18n/useTranslation';

export function App() {
  const { lang, t } = useTranslation();

  return (
    <div className="app-shell bg-halftone">
      <a className="skip-link" href="#main-content">
        {t.common.skipToContent}
      </a>

      <Navbar />

      <main id="main-content" style={{ paddingBlock: '32px 64px' }}>
        <section
          id="hero"
          className="container"
          style={{
            backgroundColor: 'var(--color-red)',
            color: 'var(--color-cream)',
            borderRadius: 'var(--radius-hero)',
            border: 'var(--border-ink)',
            boxShadow: 'var(--shadow-poster)',
            padding: 'clamp(28px, 5vw, 56px)'
          }}
        >
          <span
            style={{
              display: 'inline-block',
              background: 'var(--color-orange)',
              color: 'var(--color-ink)',
              border: '2px solid var(--color-ink)',
              borderRadius: 'var(--radius-pill)',
              padding: '6px 14px',
              fontWeight: 800,
              fontSize: '0.82rem',
              marginBlockEnd: '18px'
            }}
          >
            {t.hero.badge}
          </span>

          <h1 className="display-title" style={{ fontSize: 'clamp(2.4rem, 7vw, 5.2rem)' }}>
            <span>{t.hero.headlineLine1}</span>
            <br />
            <span className="display-outline">{t.hero.headlineLine2}</span>
          </h1>

          <p
            style={{
              maxWidth: '46ch',
              marginBlock: '20px 28px',
              fontSize: '1.05rem',
              color: 'rgba(255, 241, 220, 0.92)'
            }}
          >
            {lang === 'ar' ? BRAND.bioAr : BRAND.bio}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            <a
              href={BRAND.links.talabat}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill--cream"
            >
              <span>{t.hero.ctaPrimary}</span>
              <span className="btn-arrow" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </a>

            <a href="#menu" className="btn-pill btn-pill--orange">
              <span>{t.hero.ctaSecondary}</span>
              <span className="btn-arrow" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </a>
          </div>
        </section>

        <div id="story" />
        <div id="menu" />
        <div id="sauces" />
        <div id="find-us" />
      </main>

      <Footer />
    </div>
  );
}
