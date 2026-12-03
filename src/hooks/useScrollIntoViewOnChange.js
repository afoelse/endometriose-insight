import { useEffect, useRef } from 'react';

/** Scrolls the referenced element's top into view when `key` changes and it is above the viewport (mobile step flows). */
export default function useScrollIntoViewOnChange(key) {
  const ref = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 80 || top > window.innerHeight * 0.6) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [key]);
  return ref;
}
