import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 h-11 text-[0.9375rem] font-medium transition-colors duration-200 select-none whitespace-nowrap';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-[#f6c57a]',
  secondary: 'border border-line-strong bg-surface text-ink hover:border-ink-subtle hover:bg-surface-raised',
  ghost: 'text-ink-muted hover:text-ink',
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
}

/** Every call to action on this site is navigation, so the only button primitive is a link. */
export function ButtonLink({ variant = 'primary', external = false, className = '', children, ...props }: ButtonLinkProps) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...externalProps} {...props}>
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
