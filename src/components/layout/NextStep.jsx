import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { NEXT_STEPS, findNavItem } from './navConfig.js';
import Reveal from '../motion/Reveal.jsx';

/** "What next?" block shown at the end of content pages to guide readers onward. */
export default function NextStep() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const key = Object.keys(NEXT_STEPS).find((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (!key) return null;
  const items = NEXT_STEPS[key].map(findNavItem).filter(Boolean);

  return (
    <section className="container-page mt-24">
      <Reveal className="rounded-xl bg-ink p-8 text-white md:p-12">
        <p className="eyebrow mb-2 !text-highlight">{t('next.eyebrow')}</p>
        <h2 className="font-display text-2xl font-extrabold text-white md:text-4xl">{t('next.title')}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              className={`group flex items-center justify-between gap-4 rounded-lg p-6 transition-all hover:-translate-y-1
                ${i === 0 ? 'bg-highlight text-ink' : 'border border-white/20 hover:border-white/60'}`}
            >
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wider ${i === 0 ? 'text-ink/60' : 'text-white/50'}`}>{t(`nav.${item.group}`)}</p>
                <p className="mt-1 font-display text-xl font-bold">{t(`nav.${item.key}`)}</p>
                <p className={`mt-1 text-sm ${i === 0 ? 'text-ink/70' : 'text-white/70'}`}>{t(`nav.desc.${item.key}`)}</p>
              </div>
              <ArrowRight size={24} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
