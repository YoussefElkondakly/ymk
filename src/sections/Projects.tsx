import { ArrowRight, ChevronDown, Layers, Smartphone, Truck } from 'lucide-react';
import { useState } from 'react';
import { projects } from '../content';
import type { Project, ProjectIcon } from '../content';
import { Section } from '../components/ui/Section';
import { Tag } from '../components/ui/Tag';

const icons: Record<ProjectIcon, typeof Truck> = {
  logistics: Truck,
  saas: Layers,
  mobile: Smartphone,
};

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="eyebrow mb-4">{title}</h4>
      <ul className="space-y-2.5 text-[0.9375rem] leading-relaxed text-ink-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-ink-subtle" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const Icon = icons[project.icon];
  const detailsId = `project-${project.id}-details`;

  return (
    <article
      id={`project-${project.id}`}
      aria-labelledby={`project-${project.id}-title`}
      className="group rounded-[var(--radius-xl)] border border-line bg-surface transition-colors hover:border-line-strong"
      data-reveal
    >
      <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
        <div>
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex size-11 items-center justify-center rounded-[var(--radius-md)] border border-line-strong bg-surface-raised text-accent"
            >
              <Icon size={20} />
            </span>
            <div>
              <p className="font-mono text-xs text-ink-subtle">
                {String(index + 1).padStart(2, '0')} · {project.domain}
              </p>
              <h3 id={`project-${project.id}-title`} className="text-2xl font-semibold tracking-[-0.02em]">
                {project.name}
              </h3>
            </div>
          </div>

          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ink-muted">{project.context}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="My roles">
            {project.roles.map((role) => (
              <li key={role}>
                <Tag tone="accent">{role}</Tag>
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid content-start gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-1">
          {project.highlights.map((metric) => (
            <div key={metric.label} className="flex flex-col bg-canvas/70 p-5">
              <dt className="order-2 mt-1 text-sm text-ink">{metric.label}</dt>
              <dd className="order-1 font-mono text-[1.625rem] leading-none font-medium tracking-[-0.02em]">{metric.value}</dd>
              {metric.detail && <dd className="order-3 mt-1 text-[0.8125rem] text-ink-subtle">{metric.detail}</dd>}
            </div>
          ))}
        </dl>
      </div>

      <div className="border-t border-line">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-medium text-ink-muted transition-colors hover:text-ink sm:px-9"
        >
          <span>
            {open ? 'Hide details' : 'Show details'}
            <span className="sr-only"> for {project.name}</span>
            <span aria-hidden="true" className="ml-2 font-normal text-ink-subtle">
              Contributions · challenges · outcomes · stack
            </span>
          </span>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>

        <div id={detailsId} hidden={!open} className="border-t border-line px-6 py-8 sm:px-9 sm:py-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
            <DetailList title="What I contributed" items={project.contributions} />
            <div className="space-y-10">
              <DetailList title="The hard parts" items={project.challenges} />
              <DetailList title="Outcomes" items={project.outcomes} />
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <ul className="flex flex-wrap gap-1.5" aria-label={`Technologies used on ${project.name}`}>
              {project.stack.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
            {project.caseStudyId && (
              <a
                href={`#${project.caseStudyId}`}
                className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent hover:underline hover:underline-offset-4"
              >
                Read the case study
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      label="Selected projects"
      title="Real products, real constraints."
      intro="Three platforms I have worked on at CalibtOS — each with a different mix of engineering, quality and product work."
    >
      <div className="space-y-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}
