import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Search, BookOpen, Pill, Calculator, Users } from 'lucide-react';
import AwarenessRing from '../components/features/AwarenessRing.jsx';
import DisclaimerBox from '../components/features/DisclaimerBox.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';

export default function Home() {
  const { t } = useTranslation();

  const quickAccess = [
    { to: '/tools', icon: Search, key: 'symptomChecker' },
    { to: '/was-ist-endometriose', icon: BookOpen, key: 'whatIs' },
    { to: '/behandlungen', icon: Pill, key: 'treatments' },
    { to: '/kostenrechner', icon: Calculator, key: 'costCalc' },
  ];

  return (
    <div>
      <section className="max-w-content mx-auto px-4 md:px-6 pt-14 pb-10 text-center">
        <AwarenessRing className="w-24 h-24 md:w-28 md:h-28 mx-auto mb-6" />
        <h1 className="font-display font-bold text-4xl md:text-5xl text-text max-w-3xl mx-auto whitespace-pre-line leading-tight">
          {t('hero.title')}
        </h1>
        <p className="text-lg text-text-muted max-w-text mx-auto mt-6">{t('hero.subtitle')}</p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Button as={Link} to="/tools" variant="accent" size="lg">
            {t('hero.cta.symptoms')}
          </Button>
          <Button as={Link} to="/behandlungen" variant="outline" size="lg">
            {t('hero.cta.treatments')}
          </Button>
        </div>
        <p className="text-xs text-text-muted mt-4">{t('hero.statsSource')}</p>
      </section>

      <section className="max-w-content mx-auto px-4 md:px-6 py-10">
        <h2 className="font-display font-semibold text-2xl text-text text-center mb-8">
          {t('home.quickAccess.title')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {quickAccess.map(({ to, icon: Icon, key }) => (
            <Card as={Link} to={to} key={key} className="hover:shadow-md transition-shadow duration-200 flex gap-4 items-start">
              <span className="shrink-0 w-11 h-11 rounded-full bg-primary-light/20 flex items-center justify-center text-primary">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display font-semibold text-text">{t(`home.quickAccess.${key}.title`)}</h3>
                <p className="text-sm text-text-muted mt-1">{t(`home.quickAccess.${key}.desc`)}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-bg-section py-14">
        <div className="max-w-content mx-auto px-4 md:px-6 text-center">
          <Users size={32} className="mx-auto text-primary mb-3" aria-hidden="true" />
          <h2 className="font-display font-semibold text-2xl text-text mb-8">{t('home.notAlone.title')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div>
              <p className="font-display font-bold text-3xl text-primary">190M</p>
              <p className="text-sm text-text mt-1">{t('home.notAlone.stat1')}</p>
              <p className="text-xs text-text-muted mt-1">{t('home.notAlone.stat1Source')}</p>
            </div>
            <div>
              <p className="font-display font-bold text-3xl text-primary">Ø 7</p>
              <p className="text-sm text-text mt-1">{t('home.notAlone.stat2')}</p>
              <p className="text-xs text-text-muted mt-1">{t('home.notAlone.stat2Source')}</p>
            </div>
            <div>
              <p className="font-display font-bold text-3xl text-primary">#1</p>
              <p className="text-sm text-text mt-1">{t('home.notAlone.stat3')}</p>
              <p className="text-xs text-text-muted mt-1">{t('home.notAlone.stat3Source')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-content mx-auto px-4 md:px-6 py-10">
        <DisclaimerBox variant="info" />
      </section>
    </div>
  );
}
