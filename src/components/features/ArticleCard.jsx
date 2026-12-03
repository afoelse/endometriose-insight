import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, BookOpen, Stethoscope, MessageCircle, Flame, Baby, Brain, Clock } from 'lucide-react';
import useLang from '../../hooks/useLang.js';
import { readingMinutes, TONES } from '../../utils/articles.js';

const ICONS = { BookOpen, Stethoscope, MessageCircle, Flame, Baby, Brain };


export default function ArticleCard({ article, featured = false }) {
  const { t } = useTranslation();
  const lang = useLang();
  const Icon = ICONS[article.icon] || BookOpen;
  const minutes = readingMinutes(article, lang);

  return (
    <Link
      to={`/artikel/${article.slug}`}
      className={`group flex flex-col overflow-hidden rounded-lg border border-border bg-bg-card transition-all duration-200
        hover:-translate-y-1 hover:shadow-md hover:border-primary/40 ${featured ? 'md:flex-row' : ''}`}
    >
      <div
        className={`relative flex items-end p-6 ${TONES[article.tone]} ${featured ? 'md:w-1/2 min-h-[240px]' : 'h-40'}`}
      >
        <Icon
          size={featured ? 160 : 96}
          strokeWidth={1}
          className="absolute -right-4 -top-4 opacity-20 transition-transform duration-300 group-hover:rotate-6"
          aria-hidden="true"
        />
        <span className="relative rounded-sm bg-white/90 px-2 py-1 font-display text-xs font-bold text-ink">
          {article.category[lang]}
        </span>
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? 'md:p-8 md:justify-center' : ''}`}>
        <h3 className={`font-display font-bold text-ink ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
          {article.title[lang]}
        </h3>
        <p className="mt-2 text-text-muted">{article.excerpt[lang]}</p>
        <div className="mt-auto flex items-center justify-between pt-6 text-sm">
          <span className="inline-flex items-center gap-2 text-text-muted">
            <Clock size={16} aria-hidden="true" />
            {t('articles.minutes', { count: minutes })}
          </span>
          <span className="inline-flex items-center gap-1 font-display font-semibold text-primary">
            {t('articles.read')}
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
