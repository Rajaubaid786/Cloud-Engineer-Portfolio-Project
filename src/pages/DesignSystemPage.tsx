import { useSite } from '../context/SiteContext';
import { DESIGN_SYSTEMS, getDesignSystemMeta } from '../data/themes';

export function DesignSystemPage() {
  const { config } = useSite();
  const active = getDesignSystemMeta(config.activeTheme);

  const tokens = [
    { name: '--canvas', label: 'Primary Canvas (60%)', cssVar: 'var(--canvas)' },
    { name: '--surface', label: 'Elevated Surface (30%)', cssVar: 'var(--surface)' },
    { name: '--surface-subtle', label: 'Subtle Surface', cssVar: 'var(--surface-subtle)' },
    { name: '--accent', label: 'Primary Accent (10%)', cssVar: 'var(--accent)' },
    { name: '--ink-primary', label: 'Primary Ink', cssVar: 'var(--ink-primary)' },
    { name: '--border-hairline', label: 'Hairline Divider', cssVar: 'var(--border-hairline)' },
  ];

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 space-y-16">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
          Design System · Live Token Specification
        </p>
        <h1
          className="font-display font-bold tracking-tight text-balance"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3rem)',
            color: 'var(--ink-primary)',
          }}
        >
          Active System: {active.name}
        </h1>
        <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {active.tagline} Inspired by {active.inspiredBy}. All colors, typography, and corner
          radiuses update globally via semantic CSS custom properties.
        </p>
      </header>

      {/* Color Token Swatches */}
      <section
        className="pt-10 space-y-6"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
            Color Architecture (60-30-10)
          </h2>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Live swatches rendered directly from the active root stylesheet tokens.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {tokens.map((t) => (
            <div key={t.name} className="theme-card overflow-hidden">
              <div
                className="h-20 w-full"
                style={{
                  backgroundColor: t.cssVar,
                  borderBottom: '1px solid var(--border-hairline)',
                }}
              />
              <div className="p-3.5 space-y-1">
                <p className="font-mono-code text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {t.name}
                </p>
                <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {t.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography Specimen */}
      <section
        className="pt-10 space-y-6"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
            Typography Pairing (2+1 Rule)
          </h2>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Display: {active.fonts.display} · Body: {active.fonts.body} · Mono: {active.fonts.mono}
          </p>
        </div>

        <div className="theme-card p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <p className="font-mono-code text-xs" style={{ color: 'var(--ink-muted)' }}>
              Display Headline · {active.fonts.display}
            </p>
            <p
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              Reliable AWS Infrastructure & Automation
            </p>
          </div>
          <div
            className="pt-5 space-y-1"
            style={{ borderTop: '1px solid var(--border-hairline)' }}
          >
            <p className="font-mono-code text-xs" style={{ color: 'var(--ink-muted)' }}>
              Body Prose · {active.fonts.body}
            </p>
            <p className="text-base leading-relaxed max-w-2xl" style={{ color: 'var(--ink-secondary)' }}>
              Clean infrastructure, proper IAM hygiene, and automated provisioning pipelines
              eliminate manual drift and let engineering teams focus on product reliability.
            </p>
          </div>
          <div
            className="pt-5 space-y-1"
            style={{ borderTop: '1px solid var(--border-hairline)' }}
          >
            <p className="font-mono-code text-xs" style={{ color: 'var(--ink-muted)' }}>
              Monospace & Tabular Figures · {active.fonts.mono}
            </p>
            <p className="font-mono-code text-sm tabular-nums" style={{ color: 'var(--accent)' }}>
              terraform apply -auto-approve · 10.0.1.0/24 · 99.99% uptime
            </p>
          </div>
        </div>
      </section>

      {/* Component Primitives */}
      <section
        className="pt-10 space-y-6"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
            UI Primitives
          </h2>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Geometry: {active.radiusLabel} · Zero static pills · Clean hairline separation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="theme-card p-6 space-y-4">
            <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              Action Controls
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="theme-btn-primary px-4 py-2 text-sm font-semibold cursor-default"
              >
                Primary Action
              </button>
              <button
                type="button"
                className="theme-btn-secondary px-4 py-2 text-sm font-medium cursor-default"
              >
                Secondary Action
              </button>
            </div>
            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              Metadata format: AWS VPC · Terraform · Aug 2026
            </p>
          </div>

          <div className="theme-card p-6 space-y-4">
            <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              Form Input
            </p>
            <input
              type="text"
              readOnly
              value="us-east-1 · prod-vpc-module"
              aria-label="Sample design system input"
              className="theme-input w-full px-3.5 py-2 text-sm font-mono-code"
            />
          </div>
        </div>
      </section>

      {/* Supported Design Systems Catalog */}
      <section
        className="pt-10 space-y-6"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
            6 Built-In Design Systems
          </h2>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            The portfolio engine includes six audited themes switchable from the site owner&apos;s
            management studio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DESIGN_SYSTEMS.map((ds) => {
            const isCurrent = ds.id === active.id;
            return (
              <div
                key={ds.id}
                className="theme-card p-5 space-y-3"
                style={{
                  borderColor: isCurrent ? 'var(--accent)' : 'var(--border-hairline)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    {ds.name}
                  </p>
                  <span
                    className="font-mono-code text-[11px]"
                    style={{ color: isCurrent ? 'var(--accent)' : 'var(--ink-muted)' }}
                  >
                    {isCurrent ? 'Active' : ds.mode}
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {ds.tagline}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  {[ds.swatches.canvas, ds.swatches.surface, ds.swatches.accent, ds.swatches.ink].map(
                    (hex, i) => (
                      <span
                        key={i}
                        className="w-5 h-5 rounded-sm"
                        style={{
                          backgroundColor: hex,
                          border: '1px solid var(--border-strong)',
                        }}
                        title={hex}
                      />
                    )
                  )}
                  <span className="font-mono-code text-[11px] ml-auto" style={{ color: 'var(--ink-muted)' }}>
                    {ds.fonts.display}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
