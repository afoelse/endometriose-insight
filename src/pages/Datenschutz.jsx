import { useTranslation } from 'react-i18next';
import PageHeader from '../components/ui/PageHeader.jsx';
import { Lock } from 'lucide-react';
import { CONTACT_EMAIL } from '../config/contact.js';

export default function Datenschutz() {
  const { t, i18n } = useTranslation();
  const isDe = i18n.resolvedLanguage !== 'en';

  return (
    <div>
      <PageHeader eyebrow={t('footer.legal')} icon={Lock} title={t('footer.privacy')} intro={t('pageIntro.privacy')} />
      <div className="max-w-text mx-auto px-4 md:px-8 py-16">
      {isDe ? (
        <div className="space-y-4 text-text-muted text-sm">
          <p>Diese Website erhebt keine personenbezogenen Daten über Server oder Dritte.</p>
          <p><strong className="text-text">Symptom-Tagebuch:</strong> Alle Einträge werden ausschließlich lokal in deinem Browser (LocalStorage) gespeichert. Sie verlassen niemals dein Gerät und werden nicht an uns oder Dritte übertragen.</p>
          <p><strong className="text-text">Sprachpräferenz:</strong> Deine gewählte Sprache wird lokal in deinem Browser gespeichert.</p>
          <p><strong className="text-text">Kein Tracking:</strong> Wir verwenden kein Google Analytics, keinen Facebook Pixel und keine vergleichbaren Tracking-Tools.</p>
          <p><strong className="text-text">Cookies:</strong> Diese Website verwendet keine Cookies, die eine Einwilligung erfordern.</p>
          <p><strong className="text-text">Kontakt per E-Mail:</strong> Wenn du uns an <a href={`mailto:${CONTACT_EMAIL}`} className="text-source hover:underline">{CONTACT_EMAIL}</a> schreibst, verwenden wir deine Angaben nur, um deine Anfrage zu beantworten. Das Postfach wird bei Google (Gmail) betrieben; Nachrichten werden dort gespeichert.</p>
        </div>
      ) : (
        <div className="space-y-4 text-text-muted text-sm">
          <p>This website does not collect personal data via servers or third parties.</p>
          <p><strong className="text-text">Symptom diary:</strong> All entries are stored exclusively locally in your browser (LocalStorage). They never leave your device and are not transmitted to us or any third party.</p>
          <p><strong className="text-text">Language preference:</strong> Your chosen language is stored locally in your browser.</p>
          <p><strong className="text-text">No tracking:</strong> We do not use Google Analytics, Facebook Pixel, or comparable tracking tools.</p>
          <p><strong className="text-text">Cookies:</strong> This website does not use cookies that require consent.</p>
          <p><strong className="text-text">Contact by email:</strong> If you write to us at <a href={`mailto:${CONTACT_EMAIL}`} className="text-source hover:underline">{CONTACT_EMAIL}</a>, we use your details only to answer your request. The mailbox is hosted by Google (Gmail), where messages are stored.</p>
        </div>
      )}
      </div>
    </div>
  );
}
