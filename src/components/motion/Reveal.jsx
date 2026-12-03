import useInView from '../../hooks/useInView.js';

const FROM = {
  up: 'translate-y-8',
  left: '-translate-x-8',
  right: 'translate-x-8',
  scale: 'scale-95',
  none: '',
};

/** Fades & slides its children in once they scroll into view. */
export default function Reveal({ children, from = 'up', delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none
        ${inView ? 'opacity-100 translate-x-0 translate-y-0 scale-100' : `opacity-0 ${FROM[from]}`} ${className}`}
    >
      {children}
    </Tag>
  );
}
