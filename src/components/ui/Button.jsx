// Radii follow the 8px scale: sm → 8px, md/lg → 16px.
const VARIANTS = {
  primary: 'bg-primary text-white hover:bg-primary-dark shadow-sm',
  accent: 'bg-highlight text-ink hover:brightness-95 shadow-sm',
  dark: 'bg-ink text-white hover:bg-primary-dark',
  secondary: 'bg-secondary text-white hover:brightness-110',
  outline: 'bg-bg-card text-ink border-2 border-ink hover:bg-ink hover:text-white',
  ghost: 'bg-transparent text-ink hover:bg-bg-section',
};

const SIZES = {
  sm: 'min-h-8 py-1 px-4 text-sm rounded-sm',
  md: 'min-h-12 py-2 px-6 text-base rounded-md',
  lg: 'min-h-14 py-3 px-8 text-base md:text-lg rounded-md',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as: Component = 'button',
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 text-center leading-tight font-display font-semibold
        transition-all duration-200 ease-out active:translate-y-px
        disabled:opacity-50 disabled:cursor-not-allowed
        ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
