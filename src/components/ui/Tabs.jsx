import { useEffect, useRef } from 'react';

export default function Tabs({ tabs, active, onChange, className = '' }) {
  const listRef = useRef(null);

  // Keep the active tab visible inside the horizontally scrolling strip (e.g. after a deep link).
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector('[aria-selected="true"]');
    if (!list || !el) return;
    const left = el.offsetLeft - list.offsetLeft;
    if (left < list.scrollLeft || left + el.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: left - 16, behavior: 'smooth' });
    }
  }, [active]);

  return (
    <div className={`flex min-w-0 ${className}`}>
      <div
        ref={listRef}
        className="no-scrollbar inline-flex min-w-0 max-w-full snap-x gap-1 overflow-x-auto rounded-md border border-border bg-bg-card p-1 shadow-sm
          [mask-image:linear-gradient(to_right,black_85%,transparent)] md:[mask-image:none]"
        role="tablist"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => onChange(tab.id)}
            className={`h-10 shrink-0 snap-start whitespace-nowrap px-4 rounded-sm text-sm font-display font-semibold transition-colors duration-200
              ${active === tab.id
                ? 'bg-ink text-white'
                : 'text-text-muted hover:bg-bg-section hover:text-ink'}`}
          >
            {tab.label}
          </button>
        ))}
        <span className="w-8 shrink-0 md:hidden" aria-hidden="true" />
      </div>
    </div>
  );
}
