const VARIANTS = {
  primary: 'bg-primary-light/30 text-primary-dark',
  secondary: 'bg-secondary/20 text-secondary',
  accent: 'bg-accent-soft text-accent',
  source: 'bg-source/10 text-source',
  success: 'bg-success/15 text-success',
  warning: 'bg-warning/15 text-[#8A6A1F]',
  error: 'bg-error/15 text-error',
  neutral: 'bg-bg-section text-text-muted',
};

export default function Badge({ children, variant = 'neutral', className = '', onClick, as: Component = 'span' }) {
  return (
    <Component
      onClick={onClick}
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium font-display
        ${VARIANTS[variant]} ${onClick ? 'cursor-pointer hover:brightness-95 transition' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}
