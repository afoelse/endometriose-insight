import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import useLang from '../hooks/useLang.js';
import { CONTACT_EMAIL } from '../config/contact.js';

const TXT = {
  de: {
    eyebrow: 'Kontakt',
    title: 'Schreib uns',
    intro: 'Fragen, Hinweise auf Fehler, Quellen-Tipps oder Kooperationsanfragen? Wir freuen uns über deine Nachricht.',
    emailTitle: 'E-Mail',
    emailText: 'Am schnellsten erreichst du uns per E-Mail:',
    medicalTitle: 'Bitte beachten',
    medical: 'Wir können keine individuelle medizinische Beratung per E-Mail geben. Bei akuten Beschwerden wende dich bitte an deine Ärztin oder deinen Arzt, außerhalb der Sprechzeiten an den ärztlichen Bereitschaftsdienst (116 117) oder im Notfall an die 112.',
    helpTitle: 'Beratung und Austausch',
    help: 'Persönliche Beratung und Selbsthilfegruppen bietet die Endometriose-Vereinigung Deutschland e.V.',
    helpLink: 'Zur Endometriose-Vereinigung',
  },
  en: {
    eyebrow: 'Contact',
    title: 'Get in touch',
    intro: 'Questions, corrections, source suggestions or collaboration requests? We look forward to hearing from you.',
    emailTitle: 'Email',
    emailText: 'The quickest way to reach us is by email:',
    medicalTitle: 'Please note',
    medical: 'We cannot provide individual medical advice by email. For acute symptoms, please contact your doctor, the German out-of-hours medical service (116 117) or, in an emergency, 112.',
    helpTitle: 'Counselling and support',
    help: 'Personal counselling and support groups are offered by the Endometriose-Vereinigung Deutschland e.V.',
    helpLink: 'Visit the Endometriose-Vereinigung',
  },
};

export default function Kontakt() {
  const { t } = useTranslation();
  const lang = useLang();
  const x = TXT[lang];
  const h2 = 'mb-2 font-display text-lg font-bold text-ink';

  return (
    <div>
      <PageHeader eyebrow={x.eyebrow} icon={Mail} title={x.title} intro={x.intro} />
      <div className="max-w-text mx-auto px-4 md:px-8 py-16 space-y-8 text-text-muted">
        <section>
          <h2 className={h2}>{x.emailTitle}</h2>
          <p>
            {x.emailText}{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-source hover:underline font-semibold">{CONTACT_EMAIL}</a>
          </p>
        </section>
        <section>
          <h2 className={h2}>{x.medicalTitle}</h2>
          <p>{x.medical}</p>
        </section>
        <section>
          <h2 className={h2}>{x.helpTitle}</h2>
          <p>{x.help}</p>
          <a
            href="https://www.endometriose-vereinigung.de"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-source hover:underline"
          >
            {x.helpLink} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </section>
        <p className="text-sm">{t('footer.legal')}: <Link to="/impressum" className="text-source hover:underline">{t('footer.impressum')}</Link></p>
      </div>
    </div>
  );
}
