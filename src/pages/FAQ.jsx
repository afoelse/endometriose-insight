import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import faqData from '../data/faq.json';
import { Accordion, AccordionItem } from '../components/ui/Accordion.jsx';
import SourceButton from '../components/features/SourceButton.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import { HelpCircle } from 'lucide-react';

export default function FAQ() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'de';
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqData.faqs;
    return faqData.faqs.filter((f) =>
      f.question[lang].toLowerCase().includes(q) ||
      f.short[lang].toLowerCase().includes(q) ||
      f.detail[lang].toLowerCase().includes(q)
    );
  }, [query, lang]);

  return (
    <div>
      <PageHeader eyebrow={t('nav.faq')} icon={HelpCircle} title={t('faq.pageTitle')} intro={t('pageIntro.faq')} />
      <div className="container-page py-8 md:py-16">

      <div className="max-w-2xl mx-auto mb-8">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('faq.searchPlaceholder')}
            aria-label={t('faq.searchPlaceholder')}
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-border bg-bg-card text-text
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          />
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        {filtered.length === 0 ? (
          <p className="text-center text-text-muted">{t('faq.noResults')}</p>
        ) : (
          <Accordion>
            {filtered.map((f) => (
              <AccordionItem key={f.id} title={f.question[lang]}>
                <p className="font-medium text-text mb-2">▶ {f.short[lang]}</p>
                <p className="mb-3">▼ {f.detail[lang]}</p>
                <SourceButton ids={f.sources} />
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
      </div>
    </div>
  );
}
