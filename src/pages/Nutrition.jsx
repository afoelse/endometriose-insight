import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Salad, Leaf, Fish, Wheat, NotebookPen, CircleCheck, CircleX, Pill, Utensils, Sparkles, ArrowRight, AlertTriangle,
} from 'lucide-react';
import data from '../data/nutrition.json';
import useLang from '../hooks/useLang.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Tabs from '../components/ui/Tabs.jsx';
import EvidenceBadge from '../components/ui/EvidenceBadge.jsx';
import Button from '../components/ui/Button.jsx';
import SourceButton from '../components/features/SourceButton.jsx';
import DisclaimerBox from '../components/features/DisclaimerBox.jsx';

const ICONS = { Leaf, Fish, Wheat, NotebookPen };
const SECTIONS = ['basics', 'foods', 'supplements', 'day', 'myths'];

function SectionTitle({ eyebrow, title, intro }) {
  return (
    <div className="mb-8 max-w-2xl">
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-bold">{title}</h2>
      {intro && <p className="mt-4 text-text-muted">{intro}</p>}
    </div>
  );
}

export default function Nutrition() {
  const { t } = useTranslation();
  const lang = useLang();
  const [tab, setTab] = useState('basics');

  return (
    <div>
      <PageHeader eyebrow={t('nutrition.eyebrow')} icon={Salad} title={t('nutrition.title')} intro={t('nutrition.intro')} />

      <div className="container-page py-8 md:py-16">
        <div className="mb-8 grid grid-cols-[auto_1fr] items-start gap-4 rounded-lg bg-ink p-6 text-white md:mb-16 md:items-center md:gap-6 md:rounded-xl md:p-12">
          <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-highlight text-ink md:h-16 md:w-16 md:rounded-md">
            <Sparkles size={24} aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-white md:text-2xl">{t('nutrition.honest.title')}</h2>
            <p className="mt-2 text-sm text-white/80 md:text-base">{t('nutrition.honest.text')}</p>
          </div>
        </div>

        <Tabs
          tabs={SECTIONS.map((id) => ({ id, label: t(`nutrition.tabs.${id}`) }))}
          active={tab}
          onChange={setTab}
          className="mb-12"
        />

        {tab === 'basics' && (
          <section className="animate-fade-up">
            <SectionTitle eyebrow={t('nutrition.tabs.basics')} title={t('nutrition.basics.title')} intro={t('nutrition.basics.intro')} />
            <div className="grid gap-6 md:grid-cols-2">
              {data.principles.map((p) => {
                const Icon = ICONS[p.icon] || Leaf;
                return (
                  <Card key={p.icon} className="flex gap-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-secondary-soft text-secondary">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold">{p.title[lang]}</h3>
                      <p className="mt-2 text-text-muted">{p.text[lang]}</p>
                    </div>
                  </Card>
                );
              })}
            </div>

            <Card tone="highlight" className="mt-8 md:p-8">
              <div className="flex items-start gap-4">
                <AlertTriangle size={24} className="mt-1 shrink-0 text-ink" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-bold">{data.fodmap.title[lang]}</h3>
                  <p className="mt-2 text-ink/80">{data.fodmap.text[lang]}</p>
                </div>
              </div>
            </Card>
          </section>
        )}

        {tab === 'foods' && (
          <section className="animate-fade-up">
            <SectionTitle eyebrow={t('nutrition.tabs.foods')} title={t('nutrition.foods.title')} intro={t('nutrition.foods.intro')} />
            <div className="grid gap-6 lg:grid-cols-2">
              {[['more', CircleCheck, 'text-success', 'bg-success/10'], ['less', CircleX, 'text-error', 'bg-error/10']].map(([key, Icon, color, bg]) => (
                <Card key={key} className="p-0 overflow-hidden">
                  <div className={`flex items-center gap-4 px-6 py-4 ${bg}`}>
                    <Icon size={24} className={color} aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold">{t(`nutrition.foods.${key}`)}</h3>
                  </div>
                  <ul className="divide-y divide-border">
                    {data.foods[key].map((f) => (
                      <li key={f.name.de} className="flex items-start justify-between gap-4 px-6 py-4">
                        <div>
                          <p className="font-display font-semibold">{f.name[lang]}</p>
                          <p className="text-sm text-text-muted">{f.why[lang]}</p>
                        </div>
                        <EvidenceBadge level={f.evidence} className="shrink-0" />
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </section>
        )}

        {tab === 'supplements' && (
          <section className="animate-fade-up">
            <SectionTitle eyebrow={t('nutrition.tabs.supplements')} title={t('nutrition.supplements.title')} intro={t('nutrition.supplements.intro')} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {data.supplements.map((s) => (
                <Card key={s.name.de} className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary-soft text-primary">
                      <Pill size={20} aria-hidden="true" />
                    </span>
                    <EvidenceBadge level={s.evidence} />
                  </div>
                  <h3 className="font-display text-lg font-bold">{s.name[lang]}</h3>
                  <p className="text-sm text-text-muted">{s.note[lang]}</p>
                </Card>
              ))}
            </div>
            <DisclaimerBox variant="medical" className="mt-8" />
          </section>
        )}

        {tab === 'day' && (
          <section className="animate-fade-up">
            <SectionTitle eyebrow={t('nutrition.tabs.day')} title={t('nutrition.day.title')} intro={t('nutrition.day.intro')} />
            <ol className="relative grid gap-4 border-l-2 border-border pl-8">
              {data.day.map((d) => (
                <li key={d.meal.de} className="relative">
                  <span className="absolute -left-[41px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-4 border-bg bg-primary" aria-hidden="true" />
                  <Card className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-8">
                    <p className="w-32 shrink-0 font-display font-bold text-primary inline-flex items-center gap-2">
                      <Utensils size={16} aria-hidden="true" /> {d.meal[lang]}
                    </p>
                    <p className="text-ink">{d.idea[lang]}</p>
                  </Card>
                </li>
              ))}
            </ol>
          </section>
        )}

        {tab === 'myths' && (
          <section className="animate-fade-up">
            <SectionTitle eyebrow={t('nutrition.tabs.myths')} title={t('nutrition.myths.title')} />
            <div className="grid gap-6 md:grid-cols-2">
              {data.myths.map((m) => (
                <Card key={m.myth.de} className="p-0 overflow-hidden">
                  <div className="border-b border-border bg-bg-section px-6 py-4">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-error">{t('home.myths.myth')}</p>
                    <p className="mt-1 font-display text-lg font-bold">{m.myth[lang]}</p>
                  </div>
                  <div className="px-6 py-4">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-success">{t('home.myths.fact')}</p>
                    <p className="mt-1 text-text-muted">{m.fact[lang]}</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}

        <div className="mt-16 grid gap-6 md:grid-cols-[1fr_auto] md:items-center rounded-lg border border-border bg-bg-card p-8">
          <div>
            <h2 className="font-display text-xl font-bold">{t('nutrition.diaryCta.title')}</h2>
            <p className="mt-2 text-text-muted">{t('nutrition.diaryCta.text')}</p>
          </div>
          <Button as={Link} to="/tools">{t('nutrition.diaryCta.button')} <ArrowRight size={16} aria-hidden="true" /></Button>
        </div>

        <SourceButton
          ids={['Nirgianakis_ReprodSci_2022', 'Missmer_HumReprod_2010', 'Parazzini_HumReprod_2013', 'Moore_ANZJOG_2017', 'Armour_BMC_2019', 'Kalaitzopoulos_RBE_2021']}
          className="mt-8"
        />
      </div>
    </div>
  );
}
