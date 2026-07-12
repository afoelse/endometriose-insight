export default function AwarenessRing({ className = '' }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
      <span className="absolute inset-0 rounded-full border-4 border-primary/60 animate-pulse-ring" />
      <span className="absolute inset-3 rounded-full border-2 border-primary-light/50" />
      <svg viewBox="0 0 40 40" className="relative w-16 h-16 md:w-20 md:h-20">
        <path
          d="M20 8 C 14 8 10 13 10 18 C 10 24 15 28 20 32 C 25 28 30 24 30 18 C 30 13 26 8 20 8 Z
             M20 12 C 22.5 12 25 14.3 25 17.5 C 25 20.8 22.3 23.4 20 25.8 C 17.7 23.4 15 20.8 15 17.5 C 15 14.3 17.5 12 20 12 Z"
          fill="var(--color-primary)"
          fillRule="evenodd"
        />
        <path
          d="M20 17.5 C 20 15.5 21.6 14.5 23 15.2 C 24.4 15.9 24.6 18 23.2 19.4 C 22.2 20.4 20.6 20.6 20 20.6 C 19.4 20.6 20 19 20 17.5 Z"
          fill="var(--color-secondary)"
        />
      </svg>
    </div>
  );
}
