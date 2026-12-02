import type { ReactNode } from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useTranslation } from '../i18n/useTranslation';
import { BlurText } from './reactbits/BlurText';
import { ShinyText } from './reactbits/ShinyText';
import { Magnet } from './reactbits/Magnet';
import { ClickSpark } from './reactbits/ClickSpark';
import { ScrollVelocity } from './reactbits/ScrollVelocity';
import { StickerPill, StickerSeal } from './StickerBadge';
import './Hero.css';

interface HeroProps {
  /** Optional 3D burger canvas slot injected in Milestone 3 */
  burger3DSlot?: ReactNode;
}

export function Hero({ burger3DSlot }: HeroProps) {
  const { lang, isRtl, t } = useTranslation();

  return (
    <section id="hero" className="hero-wrapper">
      <div className="container">
        <div className="hero-card">
          {/* Headline */}
          <div className="hero-headline-wrap">
            <h1 className="display-title hero-title">
              <span className="hero-doodle" aria-hidden="true">
                {/* Original Dipy flame-burger mini icon */}
                <svg width="46" height="46" viewBox="0 0 48 48">
                  <circle cx="24" cy="24" r="22" fill="#F47B20" stroke="#2A0507" strokeWidth="3" />
                  <path
                    d="M12 22 C12 14 36 14 36 22 Z"
                    fill="#FFF1DC"
                    stroke="#2A0507"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="11"
                    y="23"
                    width="26"
                    height="6"
                    rx="3"
                    fill="#7E0710"
                    stroke="#2A0507"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M12 31 H36 C36 35 32 37 24 37 C16 37 12 35 12 31 Z"
                    fill="#FFF1DC"
                    stroke="#2A0507"
                    strokeWidth="2.5"
                  />
                </svg>
              </span>
              <BlurText text={t.hero.headlineLine1} stepMs={75} />
              <br />
              <span className="display-outline">{t.hero.headlineLine2}</span>
            </h1>
          </div>

          {/* 3-Column Stage */}
          <div className="hero-stage">
            <div className="hero-col-start">
              <p className="hero-bio">{lang === 'ar' ? BRAND.bioAr : BRAND.bio}</p>

              <div className="hero-ctas">
                <ClickSpark sparkColor="#FFF1DC" sparkCount={9}>
                  <Magnet padding={40} magnetStrength={4}>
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
                  </Magnet>
                </ClickSpark>

                <a href="#menu" className="hero-secondary-link">
                  <span>{t.hero.ctaSecondary}</span>
                  <span className="btn-arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </a>
              </div>

              <div className="hero-sticker-row">
                <StickerSeal
                  ringText={t.hero.stickerRing}
                  topLine={t.hero.stickerCenterTop}
                  bottomLine={t.hero.stickerCenterBottom}
                  isRtl={isRtl}
                />
              </div>
            </div>

            {/* Center Visual (2D LCP photo or 3D burger slot) */}
            <div className="hero-center-visual">
              <StickerPill
                topLine={t.hero.tiltTagTop}
                bottomLine={t.hero.tiltTagBottom}
                className="hero-tilt-pill"
              />

              {burger3DSlot ? (
                burger3DSlot
              ) : (
                <div className="hero-burger-frame">
                  <picture>
                    <source srcSet="/images/hero-burger.avif" type="image/avif" />
                    <source
                      srcSet="/images/hero-burger-480.webp 480w, /images/hero-burger.webp 800w"
                      sizes="(max-width: 480px) 260px, 350px"
                      type="image/webp"
                    />
                    <img
                      src="/images/hero-burger.webp"
                      alt={
                        lang === 'ar'
                          ? 'برجر ديبي المشوي على الفحم مع صوص الشيدر والموتزاريلا'
                          : 'Dipy Burger double charcoal-grilled beef burger with melted cheddar and mozzarella sticks'
                      }
                      width={800}
                      height={900}
                      fetchPriority="high"
                    />
                  </picture>
                  <span className="hero-hover-chip">
                    <ShinyText text={t.hero.hoverHint} />
                  </span>
                </div>
              )}
            </div>

            {/* End Floating Signature Pill */}
            <div className="hero-col-end">
              <a href="#menu" className="hero-feature-pill">
                <img
                  src="/images/dip-in-dipy-thumb.webp"
                  alt={t.hero.featuredTitle}
                  width={62}
                  height={62}
                  className="hero-feature-pill__img"
                />
                <div>
                  <p className="hero-feature-pill__title">{t.hero.featuredTitle}</p>
                  <p className="hero-feature-pill__hook">{t.hero.featuredHook}</p>
                  <span className="hero-feature-pill__price">{t.hero.featuredPrice}</span>
                </div>
              </a>
            </div>
          </div>

          {/* Bottom Tilted Ticker Band */}
          <div className="hero-ticker-band">
            <ScrollVelocity baseVelocity={48} isRtl={isRtl}>
              {t.hero.ticker.map((word, index) => (
                <span key={index} className="hero-ticker-item">
                  <span>{word}</span>
                  <span className="hero-ticker-dot" aria-hidden="true">
                    <Flame size={16} fill="#F47B20" />
                  </span>
                </span>
              ))}
            </ScrollVelocity>
          </div>
        </div>
      </div>
    </section>
  );
}
