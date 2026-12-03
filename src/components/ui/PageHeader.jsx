// Shared page hero: eyebrow, title, intro. Keeps every page visually consistent.
export default function PageHeader({ eyebrow, title, intro, icon: Icon, children, align = 'left' }) {
  const centered = align === 'center';
  return (
    <header className="border-b border-border bg-bg-card">
      <div className={`container-page py-10 md:py-24 ${centered ? 'text-center' : ''}`}>
        <div className={`max-w-3xl ${centered ? 'mx-auto' : ''}`}>
          {eyebrow && (
            <p className="eyebrow mb-4">
              {Icon && <Icon size={16} aria-hidden="true" />}
              {eyebrow}
            </p>
          )}
          <h1 className="font-display font-extrabold text-4xl md:text-6xl text-ink">{title}</h1>
          {intro && <p className="mt-4 text-lg md:mt-6 md:text-xl text-text-muted max-w-2xl leading-relaxed">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </header>
  );
}
