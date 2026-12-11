import { useTranslation } from 'react-i18next';
import { Scale } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import useLang from '../hooks/useLang.js';
import { CONTACT_EMAIL } from '../config/contact.js';

const OWNER = {
  name: 'Anthony Fölsener',
  street: 'Tieckstraße 39',
  city: '10115 Berlin',
  country: { de: 'Deutschland', en: 'Germany' },
  email: CONTACT_EMAIL,
};

const TXT = {
  de: {
    provider: 'Angaben gemäß § 5 DDG',
    contact: 'Kontakt',
    email: 'E-Mail',
    responsible: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
    medicalTitle: 'Medizinischer Hinweis',
    medical: 'Die Inhalte dieser Website dienen ausschließlich der allgemeinen Information und ersetzen keine ärztliche Beratung, Diagnose oder Behandlung.',
    liabilityTitle: 'Haftung für Inhalte und Links',
    liability: 'Die Inhalte wurden mit größter Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und Aktualität kann jedoch keine Gewähr übernommen werden. Für Inhalte externer Links sind ausschließlich deren Betreiber verantwortlich; zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar.',
  },
  en: {
    provider: 'Information pursuant to § 5 DDG (German Digital Services Act)',
    contact: 'Contact',
    email: 'Email',
    responsible: 'Responsible for content pursuant to § 18(2) MStV',
    medicalTitle: 'Medical notice',
    medical: 'The content of this website is for general information only and does not replace medical advice, diagnosis or treatment.',
    liabilityTitle: 'Liability for content and links',
    liability: 'The content has been created with the utmost care. However, no guarantee can be given for its accuracy, completeness or timeliness. The operators of linked external sites are solely responsible for their content; no legal violations were apparent at the time of linking.',
  },
};

export default function Impressum() {
  const { t } = useTranslation();
  const lang = useLang();
  const x = TXT[lang];
  const address = (
    <>
      {OWNER.name}<br />{OWNER.street}<br />{OWNER.city}<br />{OWNER.country[lang]}
    </>
  );

  return (
    <div>
      <PageHeader eyebrow={t('footer.legal')} icon={Scale} title={t('footer.impressum')} />
      <div className="max-w-text mx-auto px-4 md:px-8 py-16 space-y-8 text-text-muted">
        <section>
          <h2 className="mb-2 font-display text-lg font-bold text-ink">{x.provider}</h2>
          <p>{address}</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-lg font-bold text-ink">{x.contact}</h2>
          <p>{x.email}: <a href={`mailto:${OWNER.email}`} className="text-source hover:underline">{OWNER.email}</a></p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-lg font-bold text-ink">{x.responsible}</h2>
          <p>{address}</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-lg font-bold text-ink">{x.medicalTitle}</h2>
          <p>{x.medical}</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-lg font-bold text-ink">{x.liabilityTitle}</h2>
          <p>{x.liability}</p>
        </section>
      </div>
    </div>
  );
}
