import { Link } from 'react-router-dom';

export default function Logo({ compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0 focus-visible:outline focus-visible:outline-2
      focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm">
      <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#F0EBF8" />
        <path
          d="M20 8 C 14 8 10 13 10 18 C 10 24 15 28 20 32 C 25 28 30 24 30 18 C 30 13 26 8 20 8 Z
             M20 12 C 22.5 12 25 14.3 25 17.5 C 25 20.8 22.3 23.4 20 25.8 C 17.7 23.4 15 20.8 15 17.5 C 15 14.3 17.5 12 20 12 Z"
          fill="#7C5CBF"
          fillRule="evenodd"
        />
        <path
          d="M20 17.5 C 20 15.5 21.6 14.5 23 15.2 C 24.4 15.9 24.6 18 23.2 19.4 C 22.2 20.4 20.6 20.6 20 20.6 C 19.4 20.6 20 19 20 17.5 Z"
          fill="#6BB5A6"
        />
      </svg>
      {!compact && (
        <span className="font-display font-semibold text-lg text-text whitespace-nowrap">
          Endometriose Insight
        </span>
      )}
    </Link>
  );
}
