import { capabilities } from '../content';
import { Section } from '../components/ui/Section';

export function Capabilities() {
  return (
    <Section
      id="capabilities"
      index="06"
      label="Technical capabilities"
      title="Grouped by what I do with them."
      intro="No percentages, no logo wall — each capability is listed with the work that backs it up."
    >
      <ul className="grid gap-px overflow-hidden rounded-[var(--radius-xl)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((group) => (
          <li key={group.id} className="flex flex-col bg-surface p-6" data-reveal>
            <h3 className="font-semibold tracking-[-0.01em]">{group.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{group.description}</p>
            <ul className="mt-5 flex flex-1 flex-col gap-1.5 text-[0.9375rem]" aria-label={`${group.title} skills`}>
              {group.skills.map((skill) => (
                <li key={skill} className="text-ink">
                  {skill}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-4 font-mono text-[0.6875rem] tracking-[0.06em] text-ink-subtle uppercase">
              Evidence: <span className="text-ink-muted">{group.evidence.join(', ')}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
