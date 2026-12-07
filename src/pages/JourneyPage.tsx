import { useMemo, useState } from 'react';
import { useSite } from '../context/SiteContext';

export function JourneyPage() {
  const { config } = useSite();
  const [filter, setFilter] = useState<string>('All');

  const visibleEntries = useMemo(
    () => config.journey.filter((j) => j.visible),
    [config.journey]
  );

  const categories = useMemo(() => {
    const s = new Set<string>(['All']);
    visibleEntries.forEach((e) => s.add(e.category));
    return Array.from(s);
  }, [visibleEntries]);

  const filtered = useMemo(() => {
    if (filter === 'All') return visibleEntries;
    return visibleEntries.filter((e) => e.category === filter);
  }, [visibleEntries, filter]);

  return (
    <div className="max-w-[1000px] mx-auto px-5 sm:px-8 py-14 space-y-12">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
          Journey · Changelog & Milestones
        </p>
        <h1
          className="font-display font-bold tracking-tight text-balance"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3rem)',
            color: 'var(--ink-primary)',
          }}
        >
          Engineering Log & Portfolio Evolution
        </h1>
        <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          A chronological record of certifications earned, cloud infrastructure milestones,
          and iterative improvements shipped on this site.
        </p>
      </header>

      {categories.length > 1 && (
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1"
          style={{
            backgroundColor: 'var(--surface-subtle)',
            border: '1px solid var(--border-hairline)',
            borderRadius: 'var(--radius-control)',
          }}
        >
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className="px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  borderRadius: 'calc(var(--radius-control) - 2px)',
                  backgroundColor: active ? 'var(--accent)' : 'transparent',
                  color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="theme-card p-10 text-center space-y-2">
          <p className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
            No journey entries published yet
          </p>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Add milestones or releases from the hidden Admin Portal.
          </p>
        </div>
      ) : (
        <div
          className="divide-y"
          style={{
            borderTop: '1px solid var(--border-hairline)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="md:col-span-3 space-y-1">
                <p
                  className="font-mono-code text-sm font-semibold tabular-nums"
                  style={{ color: 'var(--accent)' }}
                >
                  {entry.version}
                </p>
                <p
                  className="font-mono-code text-xs tabular-nums"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {entry.date} · {entry.category}
                </p>
              </div>

              <div className="md:col-span-9 space-y-4">
                <div className="space-y-2">
                  <h2
                    className="font-display text-xl font-semibold tracking-tight"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {entry.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {entry.summary}
                  </p>
                </div>

                {entry.highlights.length > 0 && (
                  <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {entry.highlights.map((h, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span
                          className="font-mono-code text-xs mt-1 shrink-0"
                          style={{ color: 'var(--accent)' }}
                        >
                          0{idx + 1}.
                        </span>
                        <span className="leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
