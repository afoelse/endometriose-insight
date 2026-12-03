import { useTranslation } from 'react-i18next';

/** Returns 'de' | 'en' — the key used in bilingual data files. */
export default function useLang() {
  const { i18n } = useTranslation();
  return i18n.resolvedLanguage === 'en' ? 'en' : 'de';
}
