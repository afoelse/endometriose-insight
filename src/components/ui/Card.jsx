export default function Card({ children, className = '', as: Component = 'div', ...props }) {
  return (
    <Component
      className={`bg-bg-card rounded-lg shadow-sm border border-border p-6 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
