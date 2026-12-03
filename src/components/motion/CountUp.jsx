import { useEffect, useState } from 'react';
import useInView, { prefersReducedMotion } from '../../hooks/useInView.js';
import useLang from '../../hooks/useLang.js';

const easeOut = (t) => 1 - (1 - t) ** 3;

/** Counts from 0 to `to` when scrolled into view. */
export default function CountUp({ to, decimals = 0, duration = 1600, prefix = '', suffix = '', className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.5 });
  const lang = useLang();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (prefersReducedMotion()) { setValue(to); return undefined; }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(to * easeOut(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  const formatted = value.toLocaleString(lang === 'en' ? 'en-GB' : 'de-DE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={`${prefix}${to}${suffix}`}>
      {prefix}{formatted}{suffix}
    </span>
  );
}
