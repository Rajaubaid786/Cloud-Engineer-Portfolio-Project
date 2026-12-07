import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function InfrastructurePage() {
  const { config } = useSite();
  const layers = config.infrastructure;
  const [selectedId, setSelectedId] = useState<string>(layers[0]?.id ?? '');

  const activeLayer = layers.find((l) => l.id === selectedId) ?? layers[0];

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 space-y-14">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
          Infrastructure · Production Architecture Blueprint
        </p>
        <h1
          className="font-display font-bold tracking-tight text-balance"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3rem)',
            color: 'var(--ink-primary)',
          }}
        >
          How This Portfolio Is Built & Delivered
        </h1>
        <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Engineered with zero paid backend dependencies so it ships straight from GitHub to
          Netlify or Vercel Edge CDN with instant static loads, semantic design tokens, and
          portable JSON configuration.
        </p>
      </header>

      {/* Interactive Architecture Flow */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2
            className="font-display text-lg font-semibold"
            style={{ color: 'var(--ink-primary)' }}
          >
            Delivery Pipeline Topology
          </h2>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Select any layer below to inspect its runtime responsibilities and specs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {layers.map((layer) => {
            const active = activeLayer?.id === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedId(layer.id)}
                className="text-left p-5 transition-colors cursor-pointer space-y-2"
                style={{
                  backgroundColor: active ? 'var(--surface-subtle)' : 'var(--surface)',
                  border: active
                    ? '1px solid var(--accent)'
                    : '1px solid var(--border-hairline)',
                  borderRadius: 'var(--radius-card)',
                }}
              >
                <p
                  className="font-mono-code text-xs"
                  style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
                >
                  {layer.tier}
                </p>
                <p
                  className="font-display text-base font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {layer.name}
                </p>
                <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  {layer.provider}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Layer Deep Dive */}
        {activeLayer && (
          <div className="theme-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono-code text-xs" style={{ color: 'var(--accent)' }}>
                {activeLayer.tier} · {activeLayer.provider}
              </p>
              <h3
                className="font-display text-2xl font-bold tracking-tight"
                style={{ color: 'var(--ink-primary)' }}
              >
                {activeLayer.name}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {activeLayer.purpose}
              </p>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Operational Characteristics
              </p>
              <ul className="space-y-2.5 text-sm" style={{ color: 'var(--ink-primary)' }}>
                {activeLayer.specs.map((spec, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <ArrowRight
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: 'var(--accent)' }}
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Transparent Architecture Table */}
      <section
        className="pt-12 space-y-6"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        <h2
          className="font-display text-2xl font-bold tracking-tight"
          style={{ color: 'var(--ink-primary)' }}
        >
          Static Deployment Specification
        </h2>

        <div className="theme-card overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr
                style={{
                  borderBottom: '1px solid var(--border-hairline)',
                  color: 'var(--ink-muted)',
                }}
              >
                <th className="py-3.5 px-5 font-semibold text-xs">Component</th>
                <th className="py-3.5 px-5 font-semibold text-xs">Implementation</th>
                <th className="py-3.5 px-5 font-semibold text-xs">Hosting Cost</th>
                <th className="py-3.5 px-5 font-semibold text-xs">Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
              {[
                {
                  component: 'Frontend Framework',
                  impl: 'React 19 + TypeScript + Vite',
                  cost: '$0 / month',
                  rationale: 'Fast static bundle output compatible with Netlify, Vercel, and GitHub Pages.',
                },
                {
                  component: 'Routing Strategy',
                  impl: 'Hash-safe SPA router (#/page)',
                  cost: '$0 / month',
                  rationale: 'Direct URLs and page refreshes work without custom server rewrite rules.',
                },
                {
                  component: 'Theme Engine',
                  impl: '6 Semantic CSS Variable Themes',
                  cost: '$0 / month',
                  rationale: 'Instant switching across dark and light systems with zero runtime CSS overhead.',
                },
                {
                  component: 'Admin Content Store',
                  impl: 'localStorage + JSON Export/Import',
                  cost: '$0 / month',
                  rationale: 'Edit visually in-browser, then export siteConfig.json to commit to GitHub.',
                },
              ].map((row, idx) => (
                <tr key={idx} style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-4 px-5 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    {row.component}
                  </td>
                  <td className="py-4 px-5 font-mono-code text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {row.impl}
                  </td>
                  <td className="py-4 px-5 font-mono-code text-xs tabular-nums" style={{ color: 'var(--accent)' }}>
                    {row.cost}
                  </td>
                  <td className="py-4 px-5" style={{ color: 'var(--ink-secondary)' }}>
                    {row.rationale}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
