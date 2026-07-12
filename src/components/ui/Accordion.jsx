import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function Accordion({ children, className = '' }) {
  return <div className={`divide-y divide-border ${className}`}>{children}</div>;
}

export function AccordionItem({ title, children, defaultOpen = false, badge = null }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = title ? title.toString().replace(/\s+/g, '-').toLowerCase() : undefined;

  return (
    <div className="py-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`accordion-panel-${id}`}
        className="flex w-full items-center justify-between gap-4 text-left py-2 focus-visible:outline
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
      >
        <span className="flex items-center gap-2 font-display font-medium text-text">
          {badge}
          {title}
        </span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-primary transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={`accordion-panel-${id}`}
        className={`grid transition-all duration-200 ease-out ${open ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="pb-2 text-text-muted font-body">{children}</div>
        </div>
      </div>
    </div>
  );
}
