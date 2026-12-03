/** Flatten an article section into readable paragraphs (used for reading time and read-aloud). */
export function sectionTexts(section, lang) {
  return [
    ...(section.body?.[lang] || []),
    ...(section.list?.[lang] || []),
    ...(section.callout ? [section.callout[lang]] : []),
  ];
}

export function readingMinutes(article, lang) {
  const words = article.sections
    .flatMap((s) => [s.heading[lang], ...sectionTexts(s, lang)])
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 180));
}

export const TONES = {
  violet: 'bg-primary text-white',
  teal: 'bg-secondary text-white',
  rose: 'bg-accent text-white',
  yellow: 'bg-highlight text-ink',
  ink: 'bg-ink text-white',
};
