import { useTranslation } from 'react-i18next';

export default function LanguageToggle({ className = '' }) {
  const { i18n } = useTranslation();

  const setLang = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className={`flex items-center gap-1 ${className}`} role="group" aria-label="Language selector">
      {['de', 'en'].map((lng) => (
        <button
          key={lng}
          type="button"
          onClick={() => setLang(lng)}
          aria-pressed={i18n.resolvedLanguage === lng}
          className={`px-2.5 py-1 rounded-full text-xs font-display font-semibold uppercase transition-colors duration-200
            focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
            ${i18n.resolvedLanguage === lng
              ? 'bg-primary text-white'
              : 'bg-transparent text-primary border border-primary/40 hover:bg-bg-section'}`}
        >
          {lng}
        </button>
      ))}
    </div>
  );
}
