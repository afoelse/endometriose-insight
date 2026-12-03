import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Newspaper, Volume2 } from 'lucide-react';
import articlesData from '../data/articles.json';
import PageHeader from '../components/ui/PageHeader.jsx';
import Tabs from '../components/ui/Tabs.jsx';
import ArticleCard from '../components/features/ArticleCard.jsx';
import useLang from '../hooks/useLang.js';

export default function Articles() {
  const { t } = useTranslation();
  const lang = useLang();
  const [active, setActive] = useState('all');

  const categories = useMemo(() => {
    const unique = [...new Set(articlesData.articles.map((a) => a.category[lang]))];
    return [{ id: 'all', label: t('articles.all') }, ...unique.map((c) => ({ id: c, label: c }))];
  }, [lang, t]);

  const list = articlesData.articles.filter((a) => active === 'all' || a.category[lang] === active);
  const [featured, ...rest] = list;

  return (
    <div>
      <PageHeader
        eyebrow={t('articles.eyebrow')}
        icon={Newspaper}
        title={t('articles.title')}
        intro={t('articles.intro')}
      >
        <p className="inline-flex items-center gap-2 rounded-sm bg-highlight-soft px-4 py-2 text-sm font-medium text-ink">
          <Volume2 size={16} aria-hidden="true" /> {t('articles.readAloudHint')}
        </p>
      </PageHeader>

      <div className="container-page py-8 md:py-16">
        <Tabs tabs={categories} active={active} onChange={setActive} className="mb-8" />
        {featured && (
          <div className="mb-8">
            <ArticleCard article={featured} featured />
          </div>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </div>
    </div>
  );
}
