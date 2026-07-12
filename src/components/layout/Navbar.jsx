import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import LanguageToggle from '../features/LanguageToggle.jsx';

const NAV_ITEMS = [
  { to: '/', key: 'home' },
  { to: '/was-ist-endometriose', key: 'whatIs' },
  { to: '/diagnostik', key: 'diagnostics' },
  { to: '/behandlungen', key: 'treatments' },
  { to: '/kostenrechner', key: 'costCalc' },
  { to: '/tools', key: 'tools' },
  { to: '/faq', key: 'faq' },
];

export default function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `font-display text-sm font-medium px-1 py-1 border-b-2 transition-colors duration-200
     ${isActive ? 'text-primary border-primary' : 'text-text border-transparent hover:text-primary'}`;

  return (
    <header
      className={`sticky top-0 z-40 bg-bg-card/95 backdrop-blur-sm border-b border-border transition-shadow duration-200
        ${scrolled ? 'shadow-md' : ''}`}
    >
      <div className="max-w-content mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between gap-4">
        <Logo />

        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <LanguageToggle />
        </div>

        <button
          type="button"
          className="lg:hidden p-2 rounded-md text-text focus-visible:outline focus-visible:outline-2
            focus-visible:outline-primary"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="lg:hidden border-t border-border bg-bg-card px-4 py-4 flex flex-col gap-3" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `font-display text-base py-1.5 ${isActive ? 'text-primary font-semibold' : 'text-text'}`
              }
            >
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-border mt-2">
            <LanguageToggle />
          </div>
        </nav>
      )}
    </header>
  );
}
