import { about } from '../content';
import { Section } from '../components/ui/Section';

export function About() {
  return (
    <Section id="about" index="01" label="About" title={about.heading}>
      <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="space-y-6 text-[1.0625rem] leading-[1.75] text-ink-muted" data-reveal>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
          <p className="border-l-2 border-accent pl-5 text-ink">{about.ambition}</p>
        </div>

        <div>
          <h3 className="eyebrow mb-6">How that shows up in practice</h3>
          <ol className="grid gap-4 sm:grid-cols-2">
            {about.principles.map((principle, index) => (
              <li
                key={principle.title}
                data-reveal
                className="flex flex-col rounded-[var(--radius-lg)] border border-line bg-surface p-6 transition-colors hover:border-line-strong"
              >
                <span className="font-mono text-xs text-ink-subtle">{String(index + 1).padStart(2, '0')}</span>
                <h4 className="mt-3 text-lg font-semibold tracking-[-0.01em]">{principle.title}</h4>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{principle.description}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm" aria-label={`Evidence for ${principle.title}`}>
                  {principle.evidence.map((item) => (
                    <li key={item.text} className="flex gap-2.5 text-ink-muted">
                      <span aria-hidden="true" className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent" />
                      {item.href ? (
                        <a href={item.href} className="underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-accent">
                          {item.text}
                        </a>
                      ) : (
                        <span>{item.text}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
