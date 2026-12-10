import type { ReactNode } from 'react';

export function Tag({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'accent' }) {
  const tones = {
    neutral: 'border-line bg-surface text-ink-muted',
    accent: 'border-accent/30 bg-accent-soft text-accent',
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.75rem] leading-none ${tones[tone]}`}>
      {children}
    </span>
  );
}
