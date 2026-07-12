export default function Tabs({ tabs, active, onChange, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`} role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-4 py-2 rounded-full text-sm font-display font-medium transition-colors duration-200
            focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
            ${active === tab.id
              ? 'bg-primary text-white'
              : 'bg-bg-section text-text-muted hover:bg-primary-light/30'}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
