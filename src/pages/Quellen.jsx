import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';
import sourcesData from '../data/sources.json';
import PageHeader from '../components/ui/PageHeader.jsx';
import { Library } from 'lucide-react';

export default function Quellen() {
  const { t, i18n } = useTranslation();
  const isDe = i18n.resolvedLanguage !== 'en';
  const allSources = [...sourcesData.guidelines, ...sourcesData.studies];

  return (
    <div>
      <PageHeader eyebrow={t('footer.legal')} icon={Library} title={t('footer.sourcesMethodology')} intro={t('pageIntro.sources')} />
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-16">

      <div className="space-y-3 text-text-muted text-sm mb-10">
        {isDe ? (
          <>
            <p><strong className="text-text">Welche Quellen wurden genutzt?</strong> Ausschließlich peer-reviewte Studien und offizielle Leitlinien anerkannter Fachgesellschaften (DGGG, ESHRE, ASRM, NICE, WHO).</p>
            <p><strong className="text-text">Wie werden Inhalte aktualisiert?</strong> Alle Inhalte werden regelmäßig gegen aktuelle Leitlinien geprüft und bei Bedarf überarbeitet.</p>
            <p><strong className="text-text">Stand der letzten Überprüfung:</strong> Juli 2026</p>
            <p><strong className="text-text">Korrekturen:</strong> Hinweise auf veraltete oder fehlerhafte Inhalte bitte über das Impressum mitteilen.</p>
          </>
        ) : (
          <>
            <p><strong className="text-text">Which sources were used?</strong> Exclusively peer-reviewed studies and official guidelines from recognized medical societies (DGGG, ESHRE, ASRM, NICE, WHO).</p>
            <p><strong className="text-text">How is content updated?</strong> All content is regularly checked against current guidelines and revised as needed.</p>
            <p><strong className="text-text">Last review:</strong> July 2026</p>
            <p><strong className="text-text">Corrections:</strong> Please report outdated or incorrect content via the contact listed in the legal notice.</p>
          </>
        )}
      </div>

      <h2 className="font-display font-semibold text-xl text-text mb-4">{t('source.allSources')}</h2>
      <ul className="space-y-3">
        {allSources.map((src) => (
          <li key={src.id} className="text-sm border-b border-border pb-3">
            <p className="text-text-muted">{src.org}</p>
            <p className="font-medium text-text">{src.title}</p>
            <p className="text-text-muted text-xs mb-1">{src.meta}</p>
            <a href={src.url} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-1 break-all py-2 text-source hover:underline text-xs">
              {src.url} <ExternalLink size={12} />
            </a>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}
