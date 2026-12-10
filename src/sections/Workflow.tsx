import { ArrowRight, ShieldCheck } from 'lucide-react';
import { workflow } from '../content';
import { Section } from '../components/ui/Section';
import { WorkflowDiagram } from '../components/workflow/WorkflowDiagram';

export function Workflow() {
  return (
    <Section id="workflow" index="05" label="Engineering workflow" title={workflow.heading} intro={workflow.intro}>
      <WorkflowDiagram workflow={workflow} />

      <div className="mt-12 grid gap-4 lg:grid-cols-2" data-reveal>
        <div className="flex gap-4 rounded-[var(--radius-lg)] border border-line bg-surface p-6">
          <ShieldCheck size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-human" />
          <div>
            <h3 className="font-semibold">Accountability stays human</h3>
            <p className="mt-2 leading-relaxed text-ink-muted">{workflow.accountability}</p>
            <p className="mt-4 text-sm text-ink-subtle">
              Tools: <span className="text-ink-muted">{workflow.tools.join(' · ')}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-lg)] border border-line bg-surface p-6">
          <div>
            <h3 className="font-semibold">{workflow.fieldNote.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-muted">{workflow.fieldNote.body}</p>
          </div>
          <a
            href={`#${workflow.fieldNote.caseStudyId}`}
            className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-accent hover:underline hover:underline-offset-4"
          >
            Read the case study
            <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </Section>
  );
}
