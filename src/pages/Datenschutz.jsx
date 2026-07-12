import { useTranslation } from 'react-i18next';

export default function Datenschutz() {
  const { t, i18n } = useTranslation();
  const isDe = i18n.resolvedLanguage !== 'en';

  return (
    <div className="max-w-text mx-auto px-4 md:px-6 py-12">
      <h1 className="font-display font-bold text-3xl text-text mb-6">{t('footer.privacy')}</h1>
      {isDe ? (
        <div className="space-y-4 text-text-muted text-sm">
          <p>Diese Website erhebt keine personenbezogenen Daten über Server oder Dritte.</p>
          <p><strong className="text-text">Symptom-Tagebuch:</strong> Alle Einträge werden ausschließlich lokal in deinem Browser (LocalStorage) gespeichert. Sie verlassen niemals dein Gerät und werden nicht an uns oder Dritte übertragen.</p>
          <p><strong className="text-text">Sprachpräferenz:</strong> Deine gewählte Sprache wird lokal in deinem Browser gespeichert.</p>
          <p><strong className="text-text">Kein Tracking:</strong> Wir verwenden kein Google Analytics, keinen Facebook Pixel und keine vergleichbaren Tracking-Tools.</p>
          <p><strong className="text-text">Cookies:</strong> Diese Website verwendet keine Cookies, die eine Einwilligung erfordern.</p>
        </div>
      ) : (
        <div className="space-y-4 text-text-muted text-sm">
          <p>This website does not collect personal data via servers or third parties.</p>
          <p><strong className="text-text">Symptom diary:</strong> All entries are stored exclusively locally in your browser (LocalStorage). They never leave your device and are not transmitted to us or any third party.</p>
          <p><strong className="text-text">Language preference:</strong> Your chosen language is stored locally in your browser.</p>
          <p><strong className="text-text">No tracking:</strong> We do not use Google Analytics, Facebook Pixel, or comparable tracking tools.</p>
          <p><strong className="text-text">Cookies:</strong> This website does not use cookies that require consent.</p>
        </div>
      )}
    </div>
  );
}
