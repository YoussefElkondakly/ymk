import { Briefcase, GraduationCap, Sprout } from 'lucide-react';
import { experience, projects } from '../content';
import type { ExperienceEntry } from '../content';
import { Section } from '../components/ui/Section';
import { Tag } from '../components/ui/Tag';

const kindIcon: Record<ExperienceEntry['kind'], typeof Briefcase> = {
  work: Briefcase,
  internship: Sprout,
  education: GraduationCap,
};

const projectName = (id: string) => projects.find((project) => project.id === id)?.name ?? id;

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title="From backend internship to product engineering."
      intro="Backend, frontend, mobile, test architecture, delivery and requirements — and the products behind them."
    >
      <ol className="relative">
        {experience.map((entry, index) => {
          const Icon = kindIcon[entry.kind];
          const isLast = index === experience.length - 1;
          return (
            <li key={entry.id} className="relative grid gap-4 pb-12 last:pb-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10" data-reveal>
              <p className="font-mono text-sm text-ink-subtle md:pt-3 md:text-right">
                {entry.period}
                {entry.current && <span className="sr-only"> (current role)</span>}
              </p>

              <div className="relative pl-12">
                {!isLast && <span aria-hidden="true" className="absolute top-12 bottom-[-3rem] left-[1.1875rem] w-px bg-line" />}
                <span
                  aria-hidden="true"
                  className={`absolute top-1 left-0 flex size-10 items-center justify-center rounded-full border ${
                    entry.current ? 'border-accent/50 bg-accent-soft text-accent' : 'border-line-strong bg-surface text-ink-muted'
                  }`}
                >
                  <Icon size={17} />
                </span>

                <div className="rounded-[var(--radius-lg)] border border-line bg-surface p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-[-0.015em]">{entry.role}</h3>
                    {entry.current && <Tag tone="accent">Current</Tag>}
                  </div>
                  <p className="mt-1 text-ink-muted">
                    <span className="text-ink">{entry.organization}</span>
                    {entry.organizationNote && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span className="sr-only">, </span>
                        {entry.organizationNote}
                      </>
                    )}
                  </p>
                  {entry.summary && <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">{entry.summary}</p>}

                  {entry.projectIds && (
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <span className="eyebrow mr-1">Projects</span>
                      {entry.projectIds.map((id) => (
                        <a
                          key={id}
                          href={`#project-${id}`}
                          className="rounded-full border border-line-strong px-3 py-1 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                        >
                          {projectName(id)}
                        </a>
                      ))}
                    </div>
                  )}

                  {entry.stack && (
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`Technologies at ${entry.organization}`}>
                      {entry.stack.map((item) => (
                        <li key={item}>
                          <Tag>{item}</Tag>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
