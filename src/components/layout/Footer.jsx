import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AlertTriangle } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-bg-section border-t border-border mt-16">
      <div className="max-w-content mx-auto px-4 md:px-6 py-10 grid gap-8 md:grid-cols-3 text-sm">
        <div>
          <p className="font-display font-semibold text-text mb-3">{t('footer.tagline')}</p>
          <p className="font-display font-medium text-text-muted mb-2">{t('footer.quickLinks')}</p>
          <ul className="space-y-1">
            <li><Link to="/" className="text-text-muted hover:text-primary">{t('nav.home')}</Link></li>
            <li><Link to="/behandlungen" className="text-text-muted hover:text-primary">{t('nav.treatments')}</Link></li>
            <li><Link to="/kostenrechner" className="text-text-muted hover:text-primary">{t('nav.costCalc')}</Link></li>
            <li><Link to="/faq" className="text-text-muted hover:text-primary">{t('nav.faq')}</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-display font-medium text-text-muted mb-2">{t('footer.resources')}</p>
          <ul className="space-y-1">
            <li>
              <a href="https://www.endometriose-vereinigung.de" target="_blank" rel="noopener noreferrer"
                className="text-source hover:underline">
                {t('footer.assocLink')}
              </a>
            </li>
            <li>
              <a href="https://www.awmf.org/leitlinien/detail/ll/015-045.html" target="_blank" rel="noopener noreferrer"
                className="text-source hover:underline">
                {t('footer.dgggLink')}
              </a>
            </li>
            <li>
              <a href="https://www.eshre.eu" target="_blank" rel="noopener noreferrer"
                className="text-source hover:underline">
                {t('footer.eshreLink')}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display font-medium text-text-muted mb-2">{t('footer.legal')}</p>
          <ul className="space-y-1">
            <li><Link to="/impressum" className="text-text-muted hover:text-primary">{t('footer.impressum')}</Link></li>
            <li><Link to="/datenschutz" className="text-text-muted hover:text-primary">{t('footer.privacy')}</Link></li>
            <li><Link to="/quellen" className="text-text-muted hover:text-primary">{t('footer.sourcesMethodology')}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-content mx-auto px-4 md:px-6 py-6">
          <div className="flex items-start gap-2 text-xs text-text-muted bg-warning/10 border border-warning/30 rounded-md p-3">
            <AlertTriangle size={16} className="shrink-0 mt-0.5 text-warning" aria-hidden="true" />
            <p>
              <span className="font-semibold">{t('footer.medicalNotice')}</span>
            </p>
          </div>
          <p className="text-xs text-text-muted mt-4 text-center">{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
