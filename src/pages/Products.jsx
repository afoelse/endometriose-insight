import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ShoppingBag, Flame, Thermometer, Zap, Activity, Shirt, Droplet, Layers, BedDouble, Smartphone,
  Headphones, PersonStanding, Circle, Check, AlertTriangle, ShieldCheck, BadgeEuro,
} from 'lucide-react';
import data from '../data/products.json';
import useLang from '../hooks/useLang.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Tabs from '../components/ui/Tabs.jsx';
import Badge from '../components/ui/Badge.jsx';
import EvidenceBadge from '../components/ui/EvidenceBadge.jsx';
import SourceButton from '../components/features/SourceButton.jsx';

const ICONS = { Flame, Thermometer, Zap, Activity, Shirt, Droplet, Layers, BedDouble, Smartphone, Headphones, PersonStanding, Circle };

function ProductCard({ p, lang, t }) {
  const Icon = ICONS[p.icon] || ShoppingBag;
  return (
    <Card className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-md bg-ink text-highlight">
          <Icon size={24} aria-hidden="true" />
        </span>
        <div className="flex flex-wrap justify-end gap-2">
          <Badge variant="dark" className="font-mono">{p.price}</Badge>
          <EvidenceBadge level={p.evidence} />
        </div>
      </div>

      <div>
        <p className="eyebrow mb-2">{t(`products.categories.${p.category}`)}</p>
        <h3 className="font-display text-xl font-bold">{p.name[lang]}</h3>
        <p className="mt-2 text-text-muted">{p.desc[lang]}</p>
      </div>

      <div className="rounded-md bg-bg-section p-4">
        <p className="mb-2 font-display text-sm font-bold">{t('products.lookFor')}</p>
        <ul className="space-y-2 text-sm">
          {p.lookFor[lang].map((l) => (
            <li key={l} className="flex gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-success" aria-hidden="true" />
              <span>{l}</span>
            </li>
          ))}
        </ul>
      </div>

      {(p.insurance || p.caution) && (
        <div className="mt-auto space-y-2 text-sm">
          {p.insurance && (
            <p className="flex gap-2 text-secondary">
              <BadgeEuro size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{p.insurance[lang]}</span>
            </p>
          )}
          {p.caution && (
            <p className="flex gap-2 text-warning">
              <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{p.caution[lang]}</span>
            </p>
          )}
        </div>
      )}
    </Card>
  );
}

export default function Products() {
  const { t } = useTranslation();
  const lang = useLang();
  const [cat, setCat] = useState('all');
  const list = data.products.filter((p) => cat === 'all' || p.category === cat);

  return (
    <div>
      <PageHeader eyebrow={t('products.eyebrow')} icon={ShoppingBag} title={t('products.title')} intro={t('products.intro')} />

      <div className="container-page py-8 md:py-16">
        <div className="mb-12 grid gap-4 md:grid-cols-3">
          {['independent', 'evidence', 'price'].map((k, i) => {
            const Icon = [ShieldCheck, Activity, BadgeEuro][i];
            return (
              <div key={k} className="flex gap-4 rounded-md border border-border bg-bg-card p-6">
                <Icon size={24} className="shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-display font-bold">{t(`products.principles.${k}.title`)}</p>
                  <p className="mt-1 text-sm text-text-muted">{t(`products.principles.${k}.text`)}</p>
                </div>
              </div>
            );
          })}
        </div>

        <Tabs
          tabs={data.categories.map((c) => ({ id: c, label: t(`products.categories.${c}`) }))}
          active={cat}
          onChange={setCat}
          className="mb-8"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <ProductCard key={p.id} p={p} lang={lang} t={t} />)}
        </div>

        <p className="mt-12 text-sm text-text-muted">{t('products.priceLegend')}</p>
        <SourceButton ids={['Akin_ObstetGynecol_2001', 'Mira_EJOG_2015', 'Armour_BMC_2019', 'Harris_AJE_2013']} className="mt-4" />
      </div>
    </div>
  );
}
