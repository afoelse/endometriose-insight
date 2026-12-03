import useInView from '../../hooks/useInView.js';

/* All charts are hand-built SVG/CSS so they can animate on scroll and stay light. */

function Person({ active, delay }) {
  return (
    <svg
      viewBox="0 0 20 32"
      className={`h-full w-full transition-all duration-500 ease-out ${active ? 'text-accent scale-110' : 'text-border-strong'}`}
      style={{ transitionDelay: `${delay}ms` }}
      aria-hidden="true"
    >
      <circle cx="10" cy="6" r="5" fill="currentColor" />
      <path d="M2 30 V18 a8 8 0 0 1 16 0 V30 Z" fill="currentColor" />
    </svg>
  );
}

/** 10×10 grid of people; `highlight` of them light up one by one when scrolled into view. */
export function PersonGrid({ total = 100, highlight = 10, label }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  // One highlighted person per row, at scattered columns, so the ratio reads at a glance.
  const COLS = [3, 7, 1, 5, 8, 2, 6, 0, 4, 9];
  const perRow = total / 10;
  const isHighlighted = (i) => {
    const row = Math.floor(i / perRow);
    return row < highlight && i % perRow === COLS[row % COLS.length];
  };
  let order = 0;
  return (
    <div ref={ref} role="img" aria-label={label} className="grid grid-cols-10 gap-1 sm:gap-2">
      {Array.from({ length: total }, (_, i) => {
        const hl = isHighlighted(i);
        const delay = hl ? 300 + order++ * 180 : 0;
        return (
          <div key={i} className="aspect-[5/8]">
            <Person active={inView && hl} delay={delay} />
          </div>
        );
      })}
    </div>
  );
}

/** Donut with one or more segments (values in %). Segments draw in on scroll. */
export function Donut({ segments, size = 200, stroke = 28, center, label }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div ref={ref} className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="-rotate-90" role="img" aria-label={label}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-bg-section)" strokeWidth={stroke} />
        {segments.map((s, i) => {
          const len = (s.value / 100) * c;
          const el = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={stroke}
              strokeDasharray={`${inView ? len : 0} ${c}`}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
              style={{
                transition: `stroke-dasharray 1200ms cubic-bezier(.2,.8,.2,1) ${i * 400}ms`,
                ...(s.pattern ? { strokeOpacity: 0.45 } : {}),
              }}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      {center && <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{center}</div>}
    </div>
  );
}

/** Horizontal stacked bar; each part grows on scroll. parts: [{ value, color, label }] (value in %). */
export function StackedBar({ parts, height = 'h-16', showLabels = true }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <div ref={ref}>
      <div className={`flex w-full overflow-hidden rounded-md bg-bg-section ${height}`}>
        {parts.map((p, i) => (
          <div
            key={p.label}
            className="flex items-center justify-center overflow-hidden whitespace-nowrap font-display text-sm font-bold"
            style={{
              width: inView ? `${p.value}%` : '0%',
              background: p.color,
              color: p.text || '#fff',
              transition: `width 1100ms cubic-bezier(.2,.8,.2,1) ${i * 250}ms`,
            }}
          >
            {showLabels && p.value >= 12 ? p.inner ?? `${Math.round(p.value)} %` : ''}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Vertical bar chart with animated growth. bars: [{ label, value, display, color }] */
export function Bars({ bars, max = 100, height = 240, label }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <div ref={ref} role="img" aria-label={label} className="flex items-end gap-4 sm:gap-8" style={{ height }}>
      {bars.map((b, i) => (
        <div key={b.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
          <span
            className="font-display text-xl font-extrabold transition-opacity duration-500 sm:text-2xl"
            style={{ opacity: inView ? 1 : 0, transitionDelay: `${600 + i * 200}ms` }}
          >
            {b.display}
          </span>
          <div
            className="w-full rounded-t-md"
            style={{
              height: inView ? `${(b.value / max) * 100}%` : '0%',
              background: b.color,
              transition: `height 1000ms cubic-bezier(.2,.8,.2,1) ${i * 200}ms`,
              backgroundImage: b.hatched
                ? 'repeating-linear-gradient(45deg, rgba(255,255,255,.35) 0 6px, transparent 6px 12px)'
                : undefined,
            }}
          />
          <span className="text-center text-xs font-medium text-text-muted sm:text-sm">{b.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Week of 5 work days (8h blocks); `lostHours` fill in red as you scroll in. */
export function WorkWeek({ lostHours = 10.8, dayLabels }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const blocks = Array.from({ length: 40 }, (_, i) => i);
  return (
    <div ref={ref} className="grid grid-cols-5 gap-2 sm:gap-4">
      {dayLabels.map((d, day) => (
        <div key={d} className="flex flex-col gap-1">
          <span className="mb-1 text-center font-display text-xs font-bold text-text-muted">{d}</span>
          {blocks.slice(day * 8, day * 8 + 8).map((h) => {
            const lostIndex = 39 - h; // fill from the end of the week backwards
            const fraction = Math.max(0, Math.min(1, lostHours - lostIndex));
            return (
              <div key={h} className="relative h-4 overflow-hidden rounded-sm bg-bg-section sm:h-6">
                <div
                  className="absolute inset-y-0 left-0 bg-accent"
                  style={{
                    width: inView ? `${fraction * 100}%` : '0%',
                    transition: `width 300ms ease-out ${lostIndex * 70}ms`,
                  }}
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
