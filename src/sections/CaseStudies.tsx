import { caseStudies } from '../content';
import type { CaseStudy } from '../content';
import { Section } from '../components/ui/Section';
import { Tag } from '../components/ui/Tag';

function CaseStudyArticle({ study, index }: { study: CaseStudy; index: number }) {
  const titleId = `${study.id}-title`;
  return (
    <article id={study.id} aria-labelledby={titleId} className="overflow-hidden rounded-[var(--radius-xl)] border border-line bg-surface">
      <header className="grid gap-8 border-b border-line p-6 sm:p-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12" data-reveal>
        <div>
          <p className="font-mono text-xs text-ink-subtle">
            Case study {String(index + 1).padStart(2, '0')} · {study.context}
          </p>
          <h3 id={titleId} className="mt-3 text-[clamp(1.5rem,1.2rem+1.2vw,2rem)] leading-tight font-semibold tracking-[-0.02em] text-balance">
            {study.title}
          </h3>
          <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-ink-muted">{study.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tools and techniques">
            {study.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        </div>

        {study.metric && (
          <figure className="flex flex-col justify-center rounded-[var(--radius-lg)] border border-line bg-canvas/70 p-6">
            <p className="font-mono text-[2.5rem] leading-none font-medium tracking-[-0.03em] text-accent">{study.metric.value}</p>
            <figcaption className="mt-3 text-[0.9375rem] text-ink">
              {study.metric.label}
              {study.metric.detail && <span className="mt-2 block text-sm text-ink-subtle">{study.metric.detail}</span>}
            </figcaption>
          </figure>
        )}
      </header>

      <ol className="divide-y divide-line">
        {study.steps.map((step, stepIndex) => (
          <li
            key={step.key}
            className="grid gap-3 px-6 py-7 sm:px-9 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10"
            data-reveal
          >
            <h4 className="flex items-baseline gap-3 font-medium">
              <span className="font-mono text-xs text-accent">{String(stepIndex + 1).padStart(2, '0')}</span>
              {step.title}
            </h4>
            {step.body.length > 1 && step.key === 'decisions' ? (
              <ul className="space-y-3 leading-relaxed text-ink-muted">
                {step.body.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-accent" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="max-w-2xl space-y-3 leading-relaxed text-ink-muted">
                {step.body.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </article>
  );
}

export function CaseStudies() {
  return (
    <Section
      id="case-studies"
      index="04"
      label="Engineering case studies"
      title="How I work through a problem."
      intro="Problem, why it mattered, investigation, decisions, implementation, verification and lessons — in that order."
    >
      <div className="space-y-8">
        {caseStudies.map((study, index) => (
          <CaseStudyArticle key={study.id} study={study} index={index} />
        ))}
      </div>
    </Section>
  );
}
