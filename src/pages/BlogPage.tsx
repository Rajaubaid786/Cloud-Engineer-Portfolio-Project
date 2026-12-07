import { useMemo, useState } from 'react';
import { ArrowLeft, Copy, Check, Search } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function BlogPage() {
  const { config, activePostSlug, navigate } = useSite();
  const [query, setQuery] = useState('');
  const [activeSeries, setActiveSeries] = useState('All');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const visiblePosts = useMemo(
    () => config.posts.filter((p) => p.visible),
    [config.posts]
  );

  const selectedPost = useMemo(
    () =>
      activePostSlug
        ? visiblePosts.find((p) => p.slug === activePostSlug) ?? null
        : null,
    [visiblePosts, activePostSlug]
  );

  const seriesList = useMemo(() => {
    const s = new Set<string>(['All']);
    visiblePosts.forEach((p) => s.add(p.series));
    return Array.from(s);
  }, [visiblePosts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visiblePosts.filter((p) => {
      const matchesSeries = activeSeries === 'All' || p.series === activeSeries;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.topics.some((t) => t.toLowerCase().includes(q));
      return matchesSeries && matchesQuery;
    });
  }, [visiblePosts, activeSeries, query]);

  const handleCopyBlock = (code: string, idx: number) => {
    navigator.clipboard?.writeText(code);
    setCopiedIdx(idx);
    window.setTimeout(() => setCopiedIdx(null), 1600);
  };

  if (selectedPost) {
    return (
      <article className="max-w-[780px] mx-auto px-5 sm:px-8 py-14 space-y-10">
        <button
          type="button"
          onClick={() => navigate('blog')}
          className="inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all field notes</span>
        </button>

        <header className="space-y-4">
          <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            {selectedPost.series} · {selectedPost.date} · {selectedPost.readTime}
          </p>
          <h1
            className="font-display font-bold tracking-tight text-balance"
            style={{
              fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
              color: 'var(--ink-primary)',
            }}
          >
            {selectedPost.title}
          </h1>
          <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {selectedPost.summary}
          </p>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Topics: {selectedPost.topics.join(' · ')}
          </p>
        </header>

        <div
          className="pt-8 space-y-10"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          {selectedPost.sections.map((section, idx) => (
            <section key={idx} className="space-y-3.5">
              <h2
                className="font-display text-xl font-semibold tracking-tight"
                style={{ color: 'var(--ink-primary)' }}
              >
                {section.heading}
              </h2>
              <p
                className="text-[15px] sm:text-base leading-[1.75]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {section.body}
              </p>
              {section.code && (
                <div className="space-y-2 pt-1">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopyBlock(section.code!, idx)}
                      className="theme-btn-secondary inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium cursor-pointer"
                    >
                      {copiedIdx === idx ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre
                    className="font-mono-code text-xs sm:text-[13px] leading-relaxed p-4 overflow-x-auto"
                    style={{
                      backgroundColor: 'var(--surface-code)',
                      color: '#E6EDF3',
                      borderRadius: 'var(--radius-control)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <code>{section.code}</code>
                  </pre>
                </div>
              )}
            </section>
          ))}
        </div>
      </article>
    );
  }

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 space-y-12">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
          Blog · Field Notes & Cloud Series
        </p>
        <h1
          className="font-display font-bold tracking-tight text-balance"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3rem)',
            color: 'var(--ink-primary)',
          }}
        >
          Engineering Notes on AWS, IAM & Linux
        </h1>
        <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Concise operational write-ups covering cloud networking, Terraform patterns,
          least-privilege IAM hygiene, and Bash automation.
        </p>
      </header>

      {/* Search & Series Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {seriesList.length > 1 && (
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1"
            style={{
              backgroundColor: 'var(--surface-subtle)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 'var(--radius-control)',
            }}
          >
            {seriesList.map((series) => {
              const active = activeSeries === series;
              return (
                <button
                  key={series}
                  type="button"
                  onClick={() => setActiveSeries(series)}
                  className="px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    borderRadius: 'calc(var(--radius-control) - 2px)',
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                  }}
                >
                  {series}
                </button>
              );
            })}
          </div>
        )}

        <div className="relative w-full sm:w-72">
          <Search
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--ink-muted)' }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter articles or topics..."
            className="theme-input w-full pl-10 pr-3.5 py-2 text-sm"
          />
        </div>
      </div>

      {/* Article List */}
      {filteredPosts.length === 0 ? (
        <div className="theme-card p-10 text-center space-y-2">
          <p className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
            No articles match your filter
          </p>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Clear the search filter or add new field notes inside the Admin Portal.
          </p>
        </div>
      ) : (
        <div
          className="divide-y"
          style={{ borderTop: '1px solid var(--border-hairline)', borderColor: 'var(--border-hairline)' }}
        >
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => navigate('blog', { postSlug: post.slug })}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-start cursor-pointer group"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="md:col-span-3 space-y-1">
                <p className="font-mono-code text-xs tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                  {post.date}
                </p>
                <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                  {post.series}
                </p>
              </div>
              <div className="md:col-span-7 space-y-2">
                <h2
                  className="font-display text-xl font-semibold tracking-tight group-hover:underline"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {post.title}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {post.summary}
                </p>
                <p className="text-xs pt-1" style={{ color: 'var(--ink-muted)' }}>
                  {post.topics.join(' · ')} · {post.readTime}
                  {post.isPlaceholder ? ' · Starter Entry' : ''}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <span
                  className="text-xs font-semibold whitespace-nowrap"
                  style={{ color: 'var(--accent)' }}
                >
                  Read →
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
