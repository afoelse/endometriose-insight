import { useTranslation } from 'react-i18next';
import PageHeader from '../components/ui/PageHeader.jsx';
import { Scale } from 'lucide-react';

export default function Impressum() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader eyebrow={t('footer.legal')} icon={Scale} title={t('footer.impressum')} />
      <div className="max-w-text mx-auto px-4 md:px-8 py-16">
      <div className="space-y-3 text-text-muted text-sm">
        <p>Angaben gemäß § 5 TMG</p>
        <p>[Platzhalter — Name und Anschrift der/des Betreibenden]</p>
        <p>Kontakt: [Platzhalter E-Mail]</p>
        <p>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV: [Platzhalter]</p>
      </div>
      </div>
    </div>
  );
}
