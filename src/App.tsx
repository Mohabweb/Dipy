import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WaveDivider } from './components/WaveDivider';
import { Footer } from './components/Footer';
import { useTranslation } from './i18n/useTranslation';

export function App() {
  const { t } = useTranslation();

  return (
    <div className="app-shell bg-halftone">
      <a className="skip-link" href="#main-content">
        {t.common.skipToContent}
      </a>

      <WaveDivider topColor="transparent" bottomColor="var(--color-red)" flip />

      <Navbar />

      <main id="main-content">
        <Hero />

        <div id="story" />
        <div id="menu" />
        <div id="sauces" />
        <div id="find-us" />
      </main>

      <WaveDivider topColor="transparent" bottomColor="var(--color-deep-red)" />
      <Footer />
    </div>
  );
}
