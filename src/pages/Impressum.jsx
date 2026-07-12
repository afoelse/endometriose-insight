import { useTranslation } from 'react-i18next';

export default function Impressum() {
  const { t } = useTranslation();
  return (
    <div className="max-w-text mx-auto px-4 md:px-6 py-12">
      <h1 className="font-display font-bold text-3xl text-text mb-6">{t('footer.impressum')}</h1>
      <div className="space-y-3 text-text-muted text-sm">
        <p>Angaben gemäß § 5 TMG</p>
        <p>[Platzhalter — Name und Anschrift der/des Betreibenden]</p>
        <p>Kontakt: [Platzhalter E-Mail]</p>
        <p>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV: [Platzhalter]</p>
      </div>
    </div>
  );
}
