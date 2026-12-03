import scale from '../../data/painScale.json';
import useLang from '../../hooks/useLang.js';

export function painLevel(value) {
  return scale.levels.find((l) => value >= l.min && value <= l.max) || scale.levels[0];
}

/**
 * 0–10 pain scale with functional anchors. Each value shows what that level
 * means for daily life, so different people rate pain more comparably.
 */
export default function PainScale({ value, onChange, compact = false, label }) {
  const lang = useLang();
  const level = value == null ? null : painLevel(value);

  return (
    <div>
      {!compact && <p className="mb-4 text-sm text-text-muted">{scale.intro[lang]}</p>}

      <div role="radiogroup" aria-label={label} className={`grid grid-cols-6 gap-2 ${compact ? '' : 'sm:grid-cols-11 sm:gap-1'}`}>
        {Array.from({ length: 11 }, (_, n) => {
          const l = painLevel(n);
          const selected = value === n;
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${n} – ${l.label[lang]}`}
              onClick={() => onChange(n)}
              className={`flex h-12 items-center justify-center rounded-sm font-display text-sm font-bold transition-all duration-200
                ${selected ? 'scale-110 text-white shadow-md' : 'text-ink hover:-translate-y-0.5'}`}
              style={{ background: selected ? l.color : `${l.color}22` }}
            >
              {n}
            </button>
          );
        })}
      </div>

      {/* Zone labels under the scale */}
      <div className={`mt-2 hidden grid-cols-11 gap-1 text-xs font-semibold uppercase tracking-wide text-text-muted ${compact ? '' : 'sm:grid'}`}>
        {scale.levels.map((l) => (
          <span key={l.min} className="truncate text-center" style={{ gridColumn: `span ${l.max - l.min + 1}` }}>
            {l.label[lang]}
          </span>
        ))}
      </div>

      {level && (
        <div
          key={level.min}
          className="mt-4 animate-fade-up rounded-md border-l-4 bg-bg-section p-4"
          style={{ borderColor: level.color }}
        >
          <p className="font-display font-bold" style={{ color: level.color }}>
            {value}/10 · {level.label[lang]}
          </p>
          <p className="mt-1 text-sm text-ink">{level.function[lang]}</p>
          {!compact && level.compare[lang] && <p className="mt-1 text-sm italic text-text-muted">{level.compare[lang]}</p>}
        </div>
      )}
    </div>
  );
}

export const painReference = scale.reference;
