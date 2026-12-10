import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Shared section shell: numbered eyebrow, heading, optional intro, content. */
export function Section({ id, index, label, title, intro, children, className = '' }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`border-t border-line py-24 sm:py-32 ${className}`}>
      <div className="container-page">
        <header className="mb-12 max-w-3xl sm:mb-16" data-reveal>
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span className="text-accent">{index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
            <span>{label}</span>
          </p>
          <h2 id={headingId} className="text-balance text-[clamp(1.875rem,1.2rem+2.4vw,2.875rem)] leading-[1.1] font-semibold tracking-[-0.025em]">
            {title}
          </h2>
          {intro && <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ink-muted">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
