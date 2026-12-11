import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, Info, Phone } from 'lucide-react';
import links from '../data/links.json';
import { LogoMark } from '../components/layout/Logo.jsx';

// Link-in-bio page for Instagram/TikTok (/links). Standalone (no navbar/footer),
// mobile-first. Endometriose Insight only informs and forwards: no individual advice, no contact.

const rowClass =
  'group flex min-h-16 w-full items-center justify-between gap-4 rounded-md border border-border bg-bg-card px-5 py-4 text-left shadow-sm transition-colors hover:border-primary hover:bg-primary-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

function RowText({ label, desc }) {
  return (
    <span className="min-w-0">
      <span className="block font-display font-semibold leading-snug text-ink">{label}</span>
      {desc && <span className="mt-1 block text-sm leading-snug text-text-muted">{desc}</span>}
    </span>
  );
}

function Section({ title, intro, children }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-sm font-bold uppercase tracking-wider text-primary">{title}</h2>
      {intro && <p className="mt-2 text-sm text-text-muted">{intro}</p>}
      <ul className="mt-4 grid gap-3">{children}</ul>
    </section>
  );
}

export default function LinkHub() {
  useEffect(() => {
    const prev = document.title;
    document.title = 'Links | Endometriose Insight';
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="min-h-screen bg-bg">
      <main className="mx-auto w-full max-w-[560px] px-4 pb-16 pt-12">
        <header className="text-center">
          <LogoMark size={72} className="mx-auto" />
          <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink">
            Endometriose<span className="text-primary"> Insight</span>
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-text-muted">
            Wissen über Endometriose, verständlich und mit Quellen. Hier findest du unsere Website und Stellen, die dich wirklich beraten.
          </p>
        </header>

        <div role="note" className="mt-8 flex items-start gap-3 rounded-md border-l-4 border-highlight bg-highlight-soft p-4 text-left">
          <Info size={20} className="mt-0.5 shrink-0 text-ink" aria-hidden="true" />
          <p className="text-sm text-ink">
            <strong className="font-display">Wir informieren, wir beraten nicht.</strong>{' '}
            Endometriose Insight ist ein Bildungsangebot. Wir geben keine individuelle medizinische Beratung und beantworten keine persönlichen Gesundheitsfragen, auch nicht per Nachricht. Für deine Situation wende dich bitte an die Stellen unten oder an deine Ärztin oder deinen Arzt.
          </p>
        </div>

        <Section title="Auf unserer Website">
          {links.website.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className={rowClass}>
                <RowText label={l.label} desc={l.desc} />
                <ChevronRight size={20} className="shrink-0 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </Section>

        <Section title="Echte Beratung und Austausch" intro="Unabhängige Stellen, die dich persönlich beraten. Die Links führen auf externe Seiten.">
          {links.help.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                <RowText label={l.label} desc={l.desc} />
                <ArrowUpRight size={20} className="shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </Section>

        <Section title="Wenn es dringend ist" intro="Tippe auf die Nummer, um direkt anzurufen.">
          {links.urgent.map((l) => (
            <li key={l.tel} className="flex items-stretch gap-2">
              <a href={`tel:${l.tel}`} className={`${rowClass} flex-1`} aria-label={`${l.label} anrufen: ${l.number}`}>
                <span className="min-w-0">
                  <span className="block font-display font-semibold leading-snug text-ink">{l.label}</span>
                  <span className="mt-1 block font-display text-xl font-extrabold text-primary">{l.number}</span>
                  <span className="mt-1 block text-sm leading-snug text-text-muted">{l.desc}</span>
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <Phone size={18} aria-hidden="true" />
                </span>
              </a>
              {l.href && (
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-12 shrink-0 items-center justify-center rounded-md border border-border bg-bg-card text-primary shadow-sm hover:border-primary hover:bg-primary-soft"
                  aria-label={`Website: ${l.label}`}
                >
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </Section>

        <footer className="mt-12 text-center text-sm text-text-muted">
          <p>Alle Inhalte ersetzen keine ärztliche Diagnose oder Behandlung.</p>
          <p className="mt-3 flex justify-center gap-4">
            <Link to="/" className="underline hover:text-primary">Website</Link>
            <Link to="/impressum" className="underline hover:text-primary">Impressum</Link>
            <Link to="/datenschutz" className="underline hover:text-primary">Datenschutz</Link>
          </p>
        </footer>
      </main>
    </div>
  );
}
