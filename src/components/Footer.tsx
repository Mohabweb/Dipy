import { ArrowRight, Globe, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND } from '../config/brand';
import { useTranslation } from '../i18n/useTranslation';
import './Footer.css';

export function Footer() {
  const { lang, t, toggleLang } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-brand__top">
            <BrandLogo size={68} />
            <div>
              <p className="display-title footer-brand__title">{t.footer.headline}</p>
              <p className="footer-brand__bio">{lang === 'ar' ? BRAND.bioAr : BRAND.bio}</p>
            </div>
          </div>

          <div className="footer-actions">
            <a
              href={BRAND.links.talabat}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill--cream"
            >
              <span>{t.footer.talabatCta}</span>
              <span className="btn-arrow" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </a>

            <a
              href={BRAND.phones.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill--orange"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>{t.footer.whatsappCta}</span>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="footer-col__title">{t.footer.orderTitle}</h3>
          <ul className="footer-list">
            <li>
              <a href={BRAND.phones.landlineHref} className="footer-link">
                <Phone size={16} aria-hidden="true" />
                <span dir="ltr">{BRAND.phones.landlineDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={BRAND.phones.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span dir="ltr">{BRAND.phones.mobileDisplay}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-col__title">{t.footer.visitTitle}</h3>
          <p className="footer-address">
            <MapPin size={16} aria-hidden="true" />
            <span>{lang === 'ar' ? BRAND.location.ar : BRAND.location.en}</span>
          </p>
          <p className="footer-hours">
            <strong>{t.footer.hoursLabel}:</strong>{' '}
            {lang === 'ar' ? BRAND.hours.ar : BRAND.hours.en}
          </p>
          <a
            href={BRAND.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-text-cta"
          >
            <span>{t.footer.directions}</span>
            <span className="btn-arrow" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </a>
        </div>

        <div className="footer-col">
          <h3 className="footer-col__title">{t.footer.followTitle}</h3>
          <ul className="footer-list">
            <li>
              <a
                href={BRAND.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href={BRAND.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={BRAND.links.talabat}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                Talabat
              </a>
            </li>
          </ul>
          <button
            type="button"
            className="footer-lang-switch"
            onClick={toggleLang}
            aria-label={t.nav.switchLangAria}
          >
            <Globe size={15} aria-hidden="true" />
            <span>{t.nav.switchLang}</span>
          </button>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>{t.footer.rights.replace('{year}', String(year))}</p>
        <p className="footer-disclaimer">{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
