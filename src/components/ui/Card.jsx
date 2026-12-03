const TONES = {
  default: 'bg-bg-card border border-border',
  soft: 'bg-bg-section border border-transparent',
  primary: 'bg-primary-soft border border-primary/10',
  dark: 'bg-ink text-white border border-ink',
  highlight: 'bg-highlight-soft border border-highlight/60',
};

export default function Card({
  children,
  className = '',
  tone = 'default',
  interactive = false,
  as: Component = 'div',
  ...props
}) {
  // Polymorphic `as` lets Card render as a Link; interactive cards lift on hover.
  const isLink = interactive || Component !== 'div';
  return (
    <Component
      className={`rounded-lg p-6 ${TONES[tone]}
        ${isLink ? 'group transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-md hover:border-primary/40' : ''}
        ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
