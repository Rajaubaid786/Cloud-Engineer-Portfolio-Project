import { useRef } from 'react';
import { Command, ArrowUpRight } from 'lucide-react';
import { isPageEnabled, useSite } from '../context/SiteContext';
import { PageId } from '../types/site';

export function Footer() {
  const { config, navigate, setCommandOpen, openAdminPortal } = useSite();
  const clickTimestamps = useRef<number[]>([]);

  const handleHiddenAdminClick = () => {
    const now = Date.now();
    const recent = clickTimestamps.current.filter((t) => now - t < 2500);
    recent.push(now);
    clickTimestamps.current = recent;

    if (recent.length >= 5) {
      clickTimestamps.current = [];
      openAdminPortal();
    }
  };

  const primaryLinks: { id: PageId; label: string }[] = (
    [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'services', label: 'Services' },
      { id: 'portfolio', label: 'Portfolio' },
      { id: 'resume', label: 'Resume' },
      { id: 'blog', label: 'Blog' },
    ] as { id: PageId; label: string }[]
  ).filter((item) => isPageEnabled(config, item.id));

  const engineeringLinks: { id: PageId; label: string }[] = (
    [
      { id: 'terminal', label: 'Interactive Terminal' },
      { id: 'journey', label: 'Journey Log' },
      { id: 'infrastructure', label: 'Infrastructure' },
      { id: 'design-system', label: 'Design System' },
      { id: 'contact', label: 'Contact' },
    ] as { id: PageId; label: string }[]
  ).filter((item) => isPageEnabled(config, item.id));

  return (
    <footer
      className="no-print mt-24"
      style={{
        borderTop: '1px solid var(--border-hairline)',
        backgroundColor: 'var(--canvas)',
      }}
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          <div className="md:col-span-5 space-y-3">
            <p
              className="font-display text-lg font-bold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              {config.profile.fullName}
            </p>
            <p
              className="text-sm leading-relaxed max-w-sm"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {config.profile.roleTitle} based in {config.profile.location}.{' '}
              {config.profile.availability}.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="theme-btn-secondary inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer"
              >
                <Command className="w-3.5 h-3.5" />
                <span>Quick Navigation</span>
                <span
                  className="font-mono-code text-[11px] opacity-75"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Ctrl K
                </span>
              </button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3
              className="text-xs font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              Portfolio
            </h3>
            <ul className="space-y-2.5 text-sm">
              {primaryLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => navigate(link.id)}
                    className="transition-colors hover:underline cursor-pointer"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3
              className="text-xs font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              Engineering & Meta
            </h3>
            <ul className="space-y-2.5 text-sm">
              {engineeringLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => navigate(link.id)}
                    className="transition-colors hover:underline cursor-pointer"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3
              className="text-xs font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={config.profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:underline"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              {config.profile.githubUrl && (
                <li>
                  <a
                    href={config.profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:underline"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              )}
              <li>
                <a
                  href={`mailto:${config.profile.email}`}
                  className="transition-colors hover:underline"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
          style={{
            borderTop: '1px solid var(--border-hairline)',
            color: 'var(--ink-muted)',
          }}
        >
          {/* Hidden 5-click trigger for Admin Portal — intentionally styled as normal copyright text */}
          <p
            onClick={handleHiddenAdminClick}
            className="select-none cursor-default"
            title="© 2026 Muhammad Sameer Rehman"
          >
            © {new Date().getFullYear()} {config.profile.fullName}. All rights reserved.
          </p>
          <p>
            {config.profile.location} · Built for static cloud delivery
          </p>
        </div>
      </div>
    </footer>
  );
}
