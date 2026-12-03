import { Link } from 'react-router-dom';

export default function Logo({ compact = false, inverted = false }) {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0 rounded-sm">
      <span className={`flex h-10 w-10 items-center justify-center rounded-sm ${inverted ? 'bg-white' : 'bg-ink'}`}>
        <svg width="24" height="24" viewBox="0 0 40 40" aria-hidden="true">
          <path
            d="M20 6 C 13 6 8 12 8 18 C 8 25 14 30 20 35 C 26 30 32 25 32 18 C 32 12 27 6 20 6 Z
               M20 12 C 23 12 26 14.5 26 18 C 26 21.5 23 24.5 20 27 C 17 24.5 14 21.5 14 18 C 14 14.5 17 12 20 12 Z"
            fill={inverted ? '#5B21B6' : '#FFFFFF'}
            fillRule="evenodd"
          />
          <circle cx="20" cy="18" r="3" fill="#FFD43B" />
        </svg>
      </span>
      {!compact && (
        <span className={`font-display font-extrabold text-lg tracking-tight whitespace-nowrap ${inverted ? 'text-white' : 'text-ink'}`}>
          Endometriose<span className={inverted ? 'text-highlight' : 'text-primary'}> Insight</span>
        </span>
      )}
    </Link>
  );
}
