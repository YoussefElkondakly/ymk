/**
 * The site mark: two inputs converging into one output — a "Y" drawn as a
 * merge graph. Requirements in, product out. Also used for the favicon.
 */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect x="0.5" y="0.5" width="31" height="31" rx="8" fill="var(--color-surface-raised)" stroke="var(--color-line-strong)" />
      <path
        d="M9.5 8.5 16 16l6.5-7.5M16 16v8"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="8.5" r="2.1" fill="var(--color-ink)" />
      <circle cx="22.5" cy="8.5" r="2.1" fill="var(--color-ink)" />
      <circle cx="16" cy="24" r="2.4" fill="var(--color-accent)" />
    </svg>
  );
}
