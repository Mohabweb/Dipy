import { useState, useEffect } from 'react';
import { ArrowRight, Globe, Menu, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND } from '../config/brand';
import { useTranslation } from '../i18n/useTranslation';
import './Navbar.css';

interface NavbarProps {
  cartCount?: number;
  onOpenCart?: () => void;
}

export function Navbar({ cartCount = 0, onOpenCart }: NavbarProps) {
  const { t, toggleLang } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { href: '#hero', label: t.nav.home },
    { href: '#story', label: t.nav.story },
    { href: '#menu', label: t.nav.menu },
    { href: '#sauces', label: t.nav.sauces },
    { href: '#find-us', label: t.nav.findUs }
  ];

  return (
    <header className="site-header">
      <nav className="nav-pill" aria-label="Main navigation">
        <a href="#hero" className="nav-brand" aria-label={BRAND.name}>
          <BrandLogo size={42} />
          <span className="nav-brand__text">DIPY BURGER</span>
        </a>

        <ul className="nav-links">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="nav-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-lang-btn"
            onClick={toggleLang}
            aria-label={t.nav.switchLangAria}
          >
            <Globe size={16} aria-hidden="true" />
            <span>{t.nav.switchLang}</span>
          </button>

          <button
            type="button"
            className="nav-cart-btn"
            onClick={onOpenCart}
            aria-label={`${t.nav.cartLabel}${cartCount > 0 ? ` (${cartCount})` : ''}`}
          >
            <ShoppingBag size={18} aria-hidden="true" />
            {cartCount > 0 && <span className="nav-cart-badge">{cartCount}</span>}
          </button>

          <a
            href={BRAND.links.talabat}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill--red nav-order-cta"
          >
            <span>{t.nav.orderNow}</span>
            <span className="btn-arrow" aria-hidden="true">
              <ArrowRight size={16} />
            </span>
          </a>

          <button
            type="button"
            className="nav-hamburger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="nav-mobile-drawer">
          <ul className="nav-mobile-links">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={BRAND.links.talabat}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill--red nav-mobile-cta"
            onClick={() => setMobileOpen(false)}
          >
            <span>{t.nav.orderNow}</span>
            <span className="btn-arrow" aria-hidden="true">
              <ArrowRight size={16} />
            </span>
          </a>
        </div>
      )}
    </header>
  );
}
