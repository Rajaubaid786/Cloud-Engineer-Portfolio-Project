import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { isPageEnabled, useSite } from '../context/SiteContext';
import { PageId } from '../types/site';

interface NavEntry {
  id: PageId;
  label: string;
}

const PRIMARY_NAV: NavEntry[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'resume', label: 'Resume' },
  { id: 'blog', label: 'Blog' },
];

export function Navbar() {
  const { config, currentPage, navigate } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleNav = PRIMARY_NAV.filter((item) => isPageEnabled(config, item.id));
  const showContactCta = isPageEnabled(config, 'contact');

  const handleNav = (id: PageId) => {
    navigate(id);
    setMobileOpen(false);
  };

  return (
    <header
      className="no-print sticky top-0 z-40 backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--canvas) 88%, transparent)',
        borderBottom: '1px solid var(--border-hairline)',
      }}
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 text-left cursor-pointer"
          style={{ color: 'var(--ink-primary)' }}
        >
          {config.profile.brandWordmark}
        </button>

        {/* Zone 2: 4–5 clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {visibleNav.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                style={{
                  color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                }}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px]"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {showContactCta && (
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="theme-btn-primary hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 cursor-pointer"
            style={{
              color: 'var(--ink-primary)',
              borderRadius: 'var(--radius-control)',
              border: '1px solid var(--border-hairline)',
            }}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden px-5 py-4 space-y-1"
          style={{
            backgroundColor: 'var(--surface)',
            borderBottom: '1px solid var(--border-hairline)',
          }}
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium cursor-pointer"
            style={{
              color: currentPage === 'home' ? 'var(--accent)' : 'var(--ink-primary)',
            }}
          >
            Home
          </button>
          {visibleNav.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium cursor-pointer"
              style={{
                color: currentPage === item.id ? 'var(--accent)' : 'var(--ink-primary)',
              }}
            >
              {item.label}
            </button>
          ))}
          {isPageEnabled(config, 'terminal') && (
            <button
              type="button"
              onClick={() => handleNav('terminal')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium cursor-pointer"
              style={{
                color: currentPage === 'terminal' ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              Interactive Terminal
            </button>
          )}
          {isPageEnabled(config, 'journey') && (
            <button
              type="button"
              onClick={() => handleNav('journey')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium cursor-pointer"
              style={{
                color: currentPage === 'journey' ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              Journey
            </button>
          )}
          {isPageEnabled(config, 'infrastructure') && (
            <button
              type="button"
              onClick={() => handleNav('infrastructure')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium cursor-pointer"
              style={{
                color:
                  currentPage === 'infrastructure' ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              Infrastructure
            </button>
          )}
          {isPageEnabled(config, 'design-system') && (
            <button
              type="button"
              onClick={() => handleNav('design-system')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium cursor-pointer"
              style={{
                color:
                  currentPage === 'design-system' ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              Design System
            </button>
          )}
          {showContactCta && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="theme-btn-primary w-full px-4 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Contact
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
