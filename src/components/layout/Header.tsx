import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navigation, profile } from '../../content';
import { useActiveSection } from '../../hooks/useActiveSection';
import { LogoMark } from '../ui/LogoMark';

const sectionIds = navigation.map((item) => item.id);

export function Header() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/75">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <a href="#top" className="group flex items-center gap-3 rounded-md" aria-label={`${profile.name} — back to top`}>
          <LogoMark size={30} />
          <span className="text-[0.9375rem] font-semibold tracking-[-0.01em]">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = active === item.id;
              const isContact = item.id === 'contact';
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={
                      isContact
                        ? 'ml-2 inline-flex h-9 items-center rounded-full border border-line-strong px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent'
                        : `inline-flex h-9 items-center rounded-full px-3 text-sm transition-colors ${
                            isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                          }`
                    }
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-line bg-canvas lg:hidden">
        <ul className="container-page flex flex-col py-3">
          {navigation.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === item.id ? 'true' : undefined}
                className="flex items-center justify-between border-b border-line/60 py-4 text-lg text-ink-muted last:border-0 hover:text-ink aria-[current=true]:text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
