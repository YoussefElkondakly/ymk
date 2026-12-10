import { ArrowUpRight } from 'lucide-react';
import { profile } from '../content';
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons';
import { Section } from '../components/ui/Section';

const channels = [
  {
    ...profile.links.linkedin,
    Icon: LinkedInIcon,
    note: 'The best way to reach me.',
  },
  {
    ...profile.links.github,
    Icon: GitHubIcon,
    note: 'Code, experiments and this site’s source.',
  },
];

export function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      label="Contact"
      title="Let’s talk."
      intro="Happy to talk about engineering, product, AI-assisted development, or a problem you are working on."
    >
      <ul className="grid gap-4 sm:grid-cols-2" data-reveal>
        {channels.map(({ label, href, handle, note, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center justify-between gap-6 rounded-[var(--radius-xl)] border border-line bg-surface p-6 transition-colors hover:border-accent/50 sm:p-8"
            >
              <span className="flex items-center gap-5">
                <span className="flex size-12 items-center justify-center rounded-full border border-line-strong bg-surface-raised text-ink">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block text-xl font-semibold tracking-[-0.015em]">{label}</span>
                  <span className="mt-0.5 block font-mono text-sm text-ink-subtle">{handle}</span>
                  <span className="mt-2 block text-sm text-ink-muted">{note}</span>
                </span>
              </span>
              <ArrowUpRight
                size={22}
                aria-hidden="true"
                className="shrink-0 text-ink-subtle transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
