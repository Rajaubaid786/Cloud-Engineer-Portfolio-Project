import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { isPageEnabled, useSite } from '../context/SiteContext';

export function AboutPage() {
  const { config, navigate } = useSite();
  const { profile, skills, certifications } = config;
  const visibleSkills = skills.filter((s) => s.visible);
  const visibleCerts = certifications.filter((c) => c.visible);

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 space-y-16">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
          About · {profile.location}
        </p>
        <h1
          className="font-display font-bold tracking-tight text-balance"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3rem)',
            color: 'var(--ink-primary)',
          }}
        >
          {profile.fullName}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {profile.headline}
        </p>
      </header>

      {/* Narrative & Philosophy */}
      <section
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        <div className="lg:col-span-7 space-y-5">
          <h2
            className="font-display text-2xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Engineering Focus
          </h2>
          {profile.aboutParagraphs.map((para, idx) => (
            <p
              key={idx}
              className="text-base leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {para}
            </p>
          ))}
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="theme-card p-6 space-y-3">
            <p className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              Operating Principle
            </p>
            <p
              className="font-display text-lg font-medium leading-snug"
              style={{ color: 'var(--ink-primary)' }}
            >
              {profile.philosophy}
            </p>
          </div>

          <div className="theme-card p-6 space-y-4">
            <h3
              className="font-display text-base font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              Education & Network
            </h3>
            <div className="space-y-1">
              <p className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                {profile.education.institution}
              </p>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                {profile.education.focus} · {profile.education.location}
              </p>
            </div>
            <div
              className="pt-4 space-y-2 text-xs"
              style={{
                borderTop: '1px solid var(--border-hairline)',
                color: 'var(--ink-secondary)',
              }}
            >
              <p>{profile.availability}</p>
              <p>{profile.connectionsLabel}</p>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold pt-1 hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                <span>View LinkedIn Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </aside>
      </section>

      {/* Skills Breakdown */}
      {visibleSkills.length > 0 && (
        <section
          className="pt-12 space-y-8"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="space-y-2">
            <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
              Technical Depth
            </p>
            <h2
              className="font-display text-2xl font-bold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              Skills & Daily Tooling
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleSkills.map((group) => (
              <div key={group.id} className="theme-card p-6 space-y-2.5">
                <h3
                  className="font-display text-base font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {group.category}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {group.summary}
                </p>
                <p
                  className="text-sm font-medium pt-1 leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications & Exam Roadmap */}
      {visibleCerts.length > 0 && (
        <section
          className="pt-12 space-y-8"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="space-y-2">
            <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
              Licenses & Certifications
            </p>
            <h2
              className="font-display text-2xl font-bold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              Verified Credentials & Active Tracks
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleCerts.map((cert) => (
              <div key={cert.id} className="theme-card p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p
                    className="text-xs font-semibold"
                    style={{
                      color: cert.status === 'earned' ? 'var(--accent)' : 'var(--ink-muted)',
                    }}
                  >
                    {cert.status === 'earned' ? 'Earned' : 'In Progress'} · {cert.issuedDate}
                  </p>
                  <h3
                    className="font-display text-base font-semibold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {cert.title}
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {cert.issuer}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {cert.description}
                  </p>
                </div>
                {cert.credentialId && (
                  <p
                    className="font-mono-code text-[11px] pt-3 truncate"
                    style={{
                      borderTop: '1px solid var(--border-hairline)',
                      color: 'var(--ink-muted)',
                    }}
                    title={cert.credentialId}
                  >
                    ID: {cert.credentialId}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Next-Step Actions */}
      <section
        className="pt-10 flex flex-wrap items-center gap-4"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        {isPageEnabled(config, 'resume') && (
          <button
            type="button"
            onClick={() => navigate('resume')}
            className="theme-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cursor-pointer"
          >
            <span>Open ATS Resume</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
        {isPageEnabled(config, 'journey') && (
          <button
            type="button"
            onClick={() => navigate('journey')}
            className="theme-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium cursor-pointer"
          >
            <span>View Journey Changelog</span>
          </button>
        )}
        {isPageEnabled(config, 'infrastructure') && (
          <button
            type="button"
            onClick={() => navigate('infrastructure')}
            className="theme-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium cursor-pointer"
          >
            <span>Inspect Site Infrastructure</span>
          </button>
        )}
      </section>
    </div>
  );
}
