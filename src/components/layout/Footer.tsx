import { profile, site } from '../../content';

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col gap-4 text-sm text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {__BUILD_YEAR__} {profile.name}. Built with React, TypeScript and Tailwind CSS — AI-assisted, human-reviewed.
        </p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <span>No cookies. No trackers.</span>
          <a
            href={site.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-ink-subtle"
          >
            Source on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
