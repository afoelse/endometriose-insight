import { useTranslation } from 'react-i18next';

export default function LanguageToggle({ className = '' }) {
  const { i18n } = useTranslation();

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-md border border-border bg-bg-card p-1 ${className}`}
      role="group"
      aria-label="Language selector"
    >
      {['de', 'en'].map((lng) => {
        const active = i18n.resolvedLanguage === lng;
        return (
          <button
            key={lng}
            type="button"
            onClick={() => i18n.changeLanguage(lng)}
            aria-pressed={active}
            className={`h-8 w-10 rounded-sm text-xs font-display font-bold uppercase transition-colors duration-200
              ${active ? 'bg-ink text-white' : 'text-text-muted hover:text-ink'}`}
          >
            {lng}
          </button>
        );
      })}
    </div>
  );
}
