export default function Tabs({ tabs, active, onChange, className = '' }) {
  return (
    <div className={`flex ${className}`}>
      <div
        className="inline-flex max-w-full gap-1 overflow-x-auto rounded-md border border-border bg-bg-card p-1 shadow-sm"
        role="tablist"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => onChange(tab.id)}
            className={`h-10 shrink-0 whitespace-nowrap px-4 rounded-sm text-sm font-display font-semibold transition-colors duration-200
              ${active === tab.id
                ? 'bg-ink text-white'
                : 'text-text-muted hover:bg-bg-section hover:text-ink'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
