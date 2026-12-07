import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  ArrowRight,
  Terminal,
  FileText,
  Copy,
  ExternalLink,
  X,
} from 'lucide-react';
import { isPageEnabled, useSite } from '../context/SiteContext';
import { PageId } from '../types/site';

interface CommandAction {
  id: string;
  group: 'Pages' | 'Services' | 'Projects' | 'Field Notes' | 'Actions';
  label: string;
  subtitle: string;
  onSelect: () => void;
}

export function CommandPalette() {
  const { config, isCommandOpen, setCommandOpen, navigate, openServiceRequest, pushToast } =
    useSite();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isCommandOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isCommandOpen]);

  const actions = useMemo<CommandAction[]>(() => {
    const list: CommandAction[] = [];

    const pageDefs: { id: PageId; label: string; subtitle: string }[] = [
      { id: 'home', label: 'Home', subtitle: 'Overview, highlights, and selected work' },
      { id: 'about', label: 'About', subtitle: 'Cloud engineering narrative, education, and stack' },
      { id: 'services', label: 'Services', subtitle: 'Book AWS, Terraform, IAM, and Docker work' },
      { id: 'portfolio', label: 'Portfolio', subtitle: 'AWS, Terraform, and Docker projects' },
      { id: 'resume', label: 'Resume (ATS)', subtitle: 'Printable CV and plain-text ATS download' },
      { id: 'journey', label: 'Journey', subtitle: 'Engineering milestones and changelog' },
      { id: 'blog', label: 'Blog & Field Notes', subtitle: 'Technical articles on AWS, IAM, and Bash' },
      { id: 'terminal', label: 'Interactive Terminal', subtitle: 'Explore portfolio via CLI commands' },
      { id: 'infrastructure', label: 'Infrastructure', subtitle: 'Transparent static architecture blueprint' },
      { id: 'design-system', label: 'Design System', subtitle: 'Active typography, tokens, and components' },
      { id: 'contact', label: 'Contact', subtitle: 'Send a hiring inquiry or direct email' },
    ];

    pageDefs.forEach((p) => {
      if (isPageEnabled(config, p.id)) {
        list.push({
          id: `page-${p.id}`,
          group: 'Pages',
          label: p.label,
          subtitle: p.subtitle,
          onSelect: () => {
            navigate(p.id);
            setCommandOpen(false);
          },
        });
      }
    });

    if (isPageEnabled(config, 'services')) {
      config.services
        .filter((s) => s.visible)
        .forEach((svc) => {
          list.push({
            id: `svc-${svc.id}`,
            group: 'Services',
            label: svc.title,
            subtitle: `${svc.startingPrice} · ${svc.timeline}`,
            onSelect: () => {
              setCommandOpen(false);
              openServiceRequest(svc.title);
            },
          });
        });
    }

    if (isPageEnabled(config, 'portfolio')) {
      config.projects
        .filter((p) => p.visible)
        .forEach((proj) => {
          list.push({
            id: `proj-${proj.id}`,
            group: 'Projects',
            label: proj.title,
            subtitle: `${proj.category} · ${proj.stack.slice(0, 3).join(', ')}`,
            onSelect: () => {
              navigate('portfolio');
              setCommandOpen(false);
            },
          });
        });
    }

    if (isPageEnabled(config, 'blog')) {
      config.posts
        .filter((p) => p.visible)
        .forEach((post) => {
          list.push({
            id: `post-${post.id}`,
            group: 'Field Notes',
            label: post.title,
            subtitle: `${post.series} · ${post.readTime}`,
            onSelect: () => {
              navigate('blog', { postSlug: post.slug });
              setCommandOpen(false);
            },
          });
        });
    }

    list.push(
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        subtitle: config.profile.email,
        onSelect: () => {
          navigator.clipboard?.writeText(config.profile.email);
          pushToast('Email copied to clipboard.', 'success');
          setCommandOpen(false);
        },
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        subtitle: config.profile.linkedinUrl,
        onSelect: () => {
          const link = document.createElement('a');
          link.href = config.profile.linkedinUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.click();
          setCommandOpen(false);
        },
      }
    );

    return list;
  }, [config, navigate, openServiceRequest, pushToast, setCommandOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isCommandOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setCommandOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.56)', backdropFilter: 'blur(4px)' }}
      onClick={() => setCommandOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
    >
      <div
        className="theme-card w-full max-w-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div
          className="flex items-center gap-3 px-4 py-3.5"
          style={{ borderBottom: '1px solid var(--border-hairline)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, project, article, or action..."
            className="w-full bg-transparent text-sm focus:outline-none"
            style={{ color: 'var(--ink-primary)' }}
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            aria-label="Close command palette"
            className="p-1 cursor-pointer"
            style={{ color: 'var(--ink-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p
              className="px-4 py-8 text-center text-sm"
              style={{ color: 'var(--ink-muted)' }}
            >
              No matches found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.onSelect}
                  className="w-full flex items-center justify-between gap-4 px-3.5 py-2.5 text-left transition-colors cursor-pointer"
                  style={{
                    borderRadius: 'var(--radius-control)',
                    backgroundColor: isSelected ? 'var(--surface-subtle)' : 'transparent',
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm font-medium truncate"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="text-xs shrink-0"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        · {item.group}
                      </span>
                    </div>
                    <p
                      className="text-xs truncate mt-0.5"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="shrink-0" style={{ color: 'var(--ink-muted)' }}>
                    {item.id === 'page-terminal' ? (
                      <Terminal className="w-4 h-4" />
                    ) : item.id === 'page-resume' ? (
                      <FileText className="w-4 h-4" />
                    ) : item.id === 'act-copy-email' ? (
                      <Copy className="w-4 h-4" />
                    ) : item.id === 'act-linkedin' ? (
                      <ExternalLink className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div
          className="px-4 py-2.5 flex items-center justify-between text-[11px]"
          style={{
            borderTop: '1px solid var(--border-hairline)',
            color: 'var(--ink-muted)',
          }}
        >
          <span>Use Up / Down arrows to navigate · Enter to open</span>
          <span className="font-mono-code">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
