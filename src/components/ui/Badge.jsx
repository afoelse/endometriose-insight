const VARIANTS = {
  primary: 'bg-primary-soft text-primary-dark',
  secondary: 'bg-secondary-soft text-secondary',
  accent: 'bg-accent-soft text-accent',
  highlight: 'bg-highlight text-ink',
  source: 'bg-source/10 text-source',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  error: 'bg-error/10 text-error',
  neutral: 'bg-bg-section text-text-muted',
  dark: 'bg-ink text-white',
};

export default function Badge({ children, variant = 'neutral', className = '', onClick, as: Component = 'span' }) {
  return (
    <Component
      onClick={onClick}
      className={`inline-flex items-center gap-1 rounded-sm px-2 py-1 text-xs font-semibold font-display leading-none
        ${VARIANTS[variant]} ${onClick ? 'cursor-pointer hover:brightness-95 transition' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}
