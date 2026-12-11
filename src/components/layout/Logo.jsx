import { Link } from 'react-router-dom';

// Brand mark "Linse" (logo A): ring + awareness-yellow dot.
// Light: violet ring. Inverted (on ink): white ring. Dot is always yellow.
export function LogoMark({ size = 40, inverted = false, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="38" fill="none" stroke={inverted ? '#FFFFFF' : '#5B21B6'} strokeWidth="16" />
      <circle cx="62" cy="38" r="13" fill="#FFD43B" />
    </svg>
  );
}

export default function Logo({ compact = false, inverted = false }) {
  return (
    <Link to="/" className="flex items-center gap-3 shrink-0 rounded-sm" aria-label="Endometriose Insight – Startseite">
      <LogoMark size={36} inverted={inverted} />
      {!compact && (
        <span className={`font-display font-extrabold text-lg tracking-tight whitespace-nowrap ${inverted ? 'text-white' : 'text-ink'}`}>
          Endometriose<span className={inverted ? 'text-highlight' : 'text-primary'}> Insight</span>
        </span>
      )}
    </Link>
  );
}
