import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, ArrowUpRight } from 'lucide-react';
import Logo from './Logo.jsx';
import { NAV_GROUPS } from './navConfig.js';

const EXTERNAL = [
  { key: 'assocLink', url: 'https://www.endometriose-vereinigung.de' },
  { key: 'dgggLink', url: 'https://register.awmf.org/de/leitlinien/detail/015-045' },
  { key: 'eshreLink', url: 'https://www.eshre.eu/Guidelines-and-Legal/Guidelines/Endometriosis-guideline' },
];

export default function Footer() {
  const { t } = useTranslation();
  const linkCls = 'text-white/70 hover:text-white transition-colors';

  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="container-page py-16 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo inverted />
          <p className="mt-4 text-sm text-white/70 max-w-xs">{t('footer.about')}</p>
          <p className="mt-4 text-xs font-mono text-white/50">{t('footer.tagline')}</p>
        </div>

        {NAV_GROUPS.filter((g) => g.items).map((g) => (
          <div key={g.key} className="md:col-span-2">
            <p className="font-display text-sm font-bold mb-4 text-highlight">{t(`nav.${g.key}`)}</p>
            <ul className="space-y-2 text-sm">
              {g.items.map((i) => (
                <li key={i.to}><Link to={i.to} className={linkCls}>{t(`nav.${i.key}`)}</Link></li>
              ))}
              {g.key === 'guides' && (
                <li><Link to="/tools" className={linkCls}>{t('nav.tools')}</Link></li>
              )}
            </ul>
          </div>
        ))}

        <div className="md:col-span-2">
          <p className="font-display text-sm font-bold mb-4 text-highlight">{t('footer.resources')}</p>
          <ul className="space-y-2 text-sm">
            {EXTERNAL.map((e) => (
              <li key={e.key}>
                <a href={e.url} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-flex items-center gap-1`}>
                  {t(`footer.${e.key}`)} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="font-display text-sm font-bold mb-4 text-highlight">{t('footer.legal')}</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/impressum" className={linkCls}>{t('footer.impressum')}</Link></li>
            <li><Link to="/datenschutz" className={linkCls}>{t('footer.privacy')}</Link></li>
            <li><Link to="/quellen" className={linkCls}>{t('footer.sourcesMethodology')}</Link></li>
            <li><Link to="/faq" className={linkCls}>{t('nav.faq')}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex items-start gap-2 text-xs text-white/70">
            <AlertTriangle size={16} className="shrink-0 text-highlight" aria-hidden="true" />
            <p>{t('footer.medicalNotice')}</p>
          </div>
          <p className="text-xs text-white/50">{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
