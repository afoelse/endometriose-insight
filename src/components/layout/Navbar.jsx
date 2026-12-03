import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import LanguageToggle from '../features/LanguageToggle.jsx';
import { NAV_GROUPS, isItemActive } from './navConfig.js';


function Dropdown({ group, t }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const location = useLocation();
  const isActive = group.items.some((i) => isItemActive(i.to, location));

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [location.pathname, location.search]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`flex h-10 items-center gap-1 whitespace-nowrap rounded-sm px-4 font-display text-sm font-semibold transition-colors
          ${isActive ? 'text-primary' : 'text-ink hover:bg-bg-section'}`}
      >
        {t(`nav.${group.key}`)}
        <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-2 z-50">
          <div className="w-72 rounded-md border border-border bg-bg-card p-2 shadow-lg animate-fade-up">
            {group.items.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`block rounded-sm px-4 py-2 transition-colors ${isItemActive(item.to, location) ? 'bg-primary-soft' : 'hover:bg-bg-section'}`}
              >
                <span className="block font-display text-sm font-semibold text-ink">{t(`nav.${item.key}`)}</span>
                <span className="block text-xs text-text-muted">{t(`nav.desc.${item.key}`)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname, location.search]);

  const topLink = ({ isActive }) =>
    `flex h-10 items-center rounded-sm px-4 font-display text-sm font-semibold transition-colors
     ${isActive ? 'text-primary' : 'text-ink hover:bg-bg-section'}`;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200
        ${scrolled ? 'bg-bg-card/90 backdrop-blur-md border-border shadow-sm' : 'bg-bg-card border-transparent'}`}
    >
      <div className="container-page h-16 md:h-20 flex items-center justify-between gap-4">
        <Logo />

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_GROUPS.map((g) =>
            g.items ? (
              <Dropdown key={g.key} group={g} t={t} />
            ) : (
              <NavLink key={g.key} to={g.to} className={topLink}>{t(`nav.${g.key}`)}</NavLink>
            ),
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <LanguageToggle />
          <Link
            to="/tools?tool=symptomChecker"
            className="inline-flex h-10 items-center whitespace-nowrap rounded-sm bg-ink px-4 font-display text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
          >
            {t('nav.cta')}
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-sm text-ink hover:bg-bg-section"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={t('nav.toggleMenu')}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="lg:hidden max-h-[calc(100vh-64px)] overflow-y-auto border-t border-border bg-bg-card px-4 pb-8 pt-4"
          aria-label="Mobile navigation"
        >
          {NAV_GROUPS.map((g) => (
            <div key={g.key} className="border-b border-border py-4 last:border-0">
              {g.items ? (
                <>
                  <p className="eyebrow mb-2">{t(`nav.${g.key}`)}</p>
                  <div className="grid gap-1">
                    {g.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`rounded-sm px-4 py-2 font-display font-semibold ${isItemActive(item.to, location) ? 'bg-primary-soft text-primary' : 'text-ink'}`}
                      >
                        {t(`nav.${item.key}`)}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <NavLink
                  to={g.to}
                  className={({ isActive }) =>
                    `block rounded-sm px-4 py-2 font-display font-semibold ${isActive ? 'bg-primary-soft text-primary' : 'text-ink'}`}
                >
                  {t(`nav.${g.key}`)}
                </NavLink>
              )}
            </div>
          ))}
          <div className="pt-4">
            <LanguageToggle />
          </div>
        </nav>
      )}
    </header>
  );
}
