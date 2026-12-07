import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function ServicesPage() {
  const { config, openServiceRequest, navigate } = useSite();
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleServices = useMemo(
    () => config.services.filter((s) => s.visible),
    [config.services]
  );

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    visibleServices.forEach((s) => set.add(s.category));
    return Array.from(set);
  }, [visibleServices]);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return visibleServices;
    return visibleServices.filter((s) => s.category === activeCategory);
  }, [visibleServices, activeCategory]);

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 space-y-16">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
          Services · Freelance & Contract Cloud Engineering
        </p>
        <h1
          className="font-display font-bold tracking-tight text-balance"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3rem)',
            color: 'var(--ink-primary)',
          }}
        >
          Cloud Infrastructure Services Built for Reliability
        </h1>
        <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Hire me for fixed-scope AWS architectures, Terraform Infrastructure as Code, IAM
          security hardening, or Docker and Linux automation—delivered clean, documented, and
          ready for your team to own.
        </p>
      </header>

      {/* Interactive Category Filter */}
      {categories.length > 1 && (
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1"
          style={{
            backgroundColor: 'var(--surface-subtle)',
            border: '1px solid var(--border-hairline)',
            borderRadius: 'var(--radius-control)',
          }}
          role="tablist"
          aria-label="Filter services by category"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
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

      {/* Services Grid */}
      {filtered.length === 0 ? (
        <div className="theme-card p-10 text-center space-y-2">
          <p className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
            No services listed right now
          </p>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Add or enable service offerings from the Admin Portal.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((svc, idx) => (
            <article
              key={svc.id}
              className="theme-card p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    0{idx + 1}. {svc.category}
                  </p>
                  <p
                    className="font-mono-code text-xs tabular-nums"
                    style={{ color: 'var(--accent)' }}
                  >
                    {svc.timeline}
                  </p>
                </div>

                <h2
                  className="font-display text-xl font-bold tracking-tight"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {svc.title}
                </h2>

                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {svc.summary}
                </p>

                {svc.deliverables.length > 0 && (
                  <div
                    className="pt-4 space-y-2"
                    style={{ borderTop: '1px solid var(--border-hairline)' }}
                  >
                    <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                      What you receive
                    </p>
                    <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                      {svc.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 mt-0.5 shrink-0"
                            style={{ color: 'var(--accent)' }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div
                className="pt-5 flex flex-wrap items-center justify-between gap-4"
                style={{ borderTop: '1px solid var(--border-hairline)' }}
              >
                <p
                  className="font-mono-code text-xs font-semibold tabular-nums"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {svc.startingPrice}
                </p>
                <button
                  type="button"
                  onClick={() => openServiceRequest(svc.title)}
                  className="theme-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>Request Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* How Client Engagements Work */}
      <section
        className="pt-14 space-y-8"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        <div className="space-y-2">
          <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
            Engagement Process
          </p>
          <h2
            className="font-display text-2xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            How We Work Together
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01. Scope & Architecture Review',
              desc: 'Send your infrastructure goals or existing AWS setup. We agree on clear deliverables, security boundaries, and a realistic delivery window.',
            },
            {
              step: '02. Clean IaC & Implementation',
              desc: 'Infrastructure is built using modular Terraform, least-privilege IAM, containerized workloads, and automated Bash scripts—no brittle console clicks.',
            },
            {
              step: '03. Verification & Clean Handover',
              desc: 'You receive the full Git repository, runbooks, and architecture documentation so your team can run and scale it without constant babysitting.',
            },
          ].map((item) => (
            <div key={item.step} className="theme-card p-6 space-y-2.5">
              <h3
                className="font-display text-base font-semibold"
                style={{ color: 'var(--ink-primary)' }}
              >
                {item.step}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Scope CTA */}
      <section className="theme-card p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2
            className="font-display text-2xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Need a custom AWS architecture or ongoing DevOps support?
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Share your stack and requirements directly—whether it&apos;s a one-time Terraform
            migration, security cleanup, or a remote engineering engagement.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openServiceRequest('Custom Cloud Engineering Project')}
            className="theme-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            <span>Send Project Brief</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="theme-btn-secondary px-4 py-3 text-sm font-medium whitespace-nowrap cursor-pointer"
          >
            Direct Contact
          </button>
        </div>
      </section>
    </div>
  );
}
