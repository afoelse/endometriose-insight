import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="container-page py-24 text-center">
      <p className="font-mono text-sm text-primary">404</p>
      <h1 className="mt-4 font-display text-4xl font-extrabold">{t('notFound.title')}</h1>
      <p className="mt-4 text-text-muted">{t('notFound.text')}</p>
      <Button as={Link} to="/" className="mt-8">{t('notFound.cta')}</Button>
    </div>
  );
}
