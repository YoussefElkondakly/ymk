import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { heroMetrics, profile } from '../content';
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons';
import { ButtonLink } from '../components/ui/Button';

function IdentityCard() {
  const rows: { term: string; value: string }[] = [
    { term: 'Now', value: `${profile.currentRole.organization}, since ${profile.currentRole.since}` },
    { term: 'Experience', value: profile.experienceSummary },
    { term: 'Education', value: `${profile.education.degree}, ${profile.education.institution} (${profile.education.year})` },
    { term: 'Based in', value: profile.location },
  ];

  return (
    <aside
      aria-label="At a glance"
      className="relative overflow-hidden rounded-[var(--radius-xl)] border border-line bg-surface/80 p-6 shadow-[0_1px_0_0_rgb(255_255_255/0.04)_inset,0_30px_80px_-40px_rgb(0_0_0/0.8)] sm:p-7"
    >
      <div className="flex items-center gap-4">
        {profile.photo ? (
          <img
            src={`${import.meta.env.BASE_URL}${profile.photo.src}`}
            alt={profile.photo.alt}
            width={56}
            height={56}
            className="size-14 rounded-full border border-line-strong object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex size-14 items-center justify-center rounded-full border border-line-strong bg-surface-raised font-mono text-lg font-medium text-accent"
          >
            {profile.initials}
          </span>
        )}
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="text-sm text-ink-muted">{profile.title}</p>
        </div>
      </div>

      <dl className="mt-6 space-y-3.5 border-t border-line pt-6 text-sm">
        {rows.map((row) => (
          <div key={row.term} className="grid grid-cols-[6.5rem_1fr] gap-3">
            <dt className="font-mono text-[0.75rem] tracking-[0.08em] text-ink-subtle uppercase">{row.term}</dt>
            <dd className="text-ink-muted">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 border-t border-line pt-6">
        <p className="font-mono text-[0.75rem] tracking-[0.08em] text-ink-subtle uppercase">Works across</p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Focus areas">
          {profile.focusAreas.map((area) => (
            <li key={area} className="rounded-full border border-line bg-canvas/60 px-2.5 py-1 text-[0.8125rem] text-ink-muted">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[120px]"
      />

      <div className="container-page relative grid gap-14 pt-16 pb-20 sm:pt-24 sm:pb-28 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center lg:gap-16 lg:pt-28">
        <div>
          <p className="flex items-center gap-2.5 font-mono text-[0.8125rem] text-ink-muted">
            <span aria-hidden="true" className="inline-flex size-1.5 rounded-full bg-accent" />
            Currently at {profile.currentRole.organization} · {profile.location}
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-[clamp(2.75rem,1.6rem+5.2vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance"
          >
            {profile.name}
          </h1>

          <p className="mt-6 max-w-[38rem] text-[clamp(1.125rem,1rem+0.6vw,1.375rem)] leading-[1.5] text-pretty text-ink-muted">
            <span className="text-ink">{profile.title}.</span> {profile.headline}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="#projects">
              Explore my work
              <ArrowDown size={16} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={profile.links.linkedin.href} variant="secondary" external>
              <LinkedInIcon size={16} />
              Contact on LinkedIn
            </ButtonLink>
            <ButtonLink href={profile.links.github.href} variant="ghost" external>
              <GitHubIcon size={16} />
              GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </ButtonLink>
            {profile.cv && (
              <ButtonLink href={`${import.meta.env.BASE_URL}${profile.cv.href}`} variant="ghost" download>
                <Download size={16} aria-hidden="true" />
                {profile.cv.label}
              </ButtonLink>
            )}
          </div>

          <dl className="mt-14 grid max-w-[40rem] grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-3">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="flex flex-col bg-canvas p-5">
                <dt className="order-2 mt-1 text-sm font-medium text-ink">{metric.label}</dt>
                <dd className="order-1 font-mono text-2xl font-medium tracking-[-0.02em] text-ink">{metric.value}</dd>
                {metric.detail && <dd className="order-3 mt-1.5 text-[0.8125rem] leading-snug text-ink-subtle">{metric.detail}</dd>}
              </div>
            ))}
          </dl>
        </div>

        <IdentityCard />
      </div>
    </section>
  );
}
