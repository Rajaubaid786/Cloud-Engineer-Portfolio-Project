import { Download, Printer, ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function ResumePage() {
  const { config, pushToast } = useSite();
  const { profile, skills, certifications, projects } = config;

  const visibleSkills = skills.filter((s) => s.visible);
  const visibleCerts = certifications.filter((c) => c.visible);
  const visibleProjects = projects.filter((p) => p.visible);

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadAtsTxt = () => {
    const lines: string[] = [
      profile.fullName.toUpperCase(),
      profile.headline,
      `${profile.location} | ${profile.email} | ${profile.linkedinUrl}`,
      profile.availability,
      '',
      'PROFESSIONAL SUMMARY',
      ...profile.aboutParagraphs,
      profile.philosophy,
      '',
      'CORE TECHNICAL SKILLS',
      ...visibleSkills.map((g) => `- ${g.category}: ${g.items.join(', ')}`),
      '',
      'PROJECTS & HANDS-ON INFRASTRUCTURE',
      ...visibleProjects.flatMap((p) => [
        `${p.title} (${p.date}) — ${p.stack.join(', ')}`,
        `  ${p.summary}`,
        ...p.decisions.map((d) => `  * ${d}`),
        '',
      ]),
      'CERTIFICATIONS & ACTIVE TRACKS',
      ...visibleCerts.map(
        (c) =>
          `- ${c.title} | ${c.issuer} | ${c.issuedDate}${
            c.credentialId ? ` | ID: ${c.credentialId}` : ''
          }`
      ),
      '',
      'EDUCATION',
      `${profile.education.institution} — ${profile.education.location}`,
      `${profile.education.focus} (${profile.education.status})`,
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.fullName.toLowerCase().replace(/\s+/g, '-')}-ats-resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Downloaded ATS-friendly plain-text resume.', 'success');
  };

  return (
    <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-14 space-y-8">
      {/* Action Header (hidden when printing) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div className="space-y-2">
          <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
            Curriculum Vitae · ATS Structured
          </p>
          <h1
            className="font-display font-bold tracking-tight"
            style={{
              fontSize: 'clamp(2rem, 3.4vw, 2.75rem)',
              color: 'var(--ink-primary)',
            }}
          >
            Resume
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handlePrintPdf}
            className="theme-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save ATS PDF</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadAtsTxt}
            className="theme-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download .txt</span>
          </button>
        </div>
      </div>

      {/* ATS Resume Sheet */}
      <article className="print-resume-sheet theme-card p-8 sm:p-12 space-y-10">
        {/* Identity Header */}
        <header
          className="pb-6 space-y-2"
          style={{ borderBottom: '1px solid var(--border-hairline)' }}
        >
          <h2
            className="font-display text-3xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            {profile.fullName}
          </h2>
          <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
            {profile.headline}
          </p>
          <div
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs pt-1"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <span>{profile.location}</span>
            <span>·</span>
            <span>{profile.email}</span>
            <span>·</span>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
              style={{ color: 'var(--ink-primary)' }}
            >
              <span>linkedin.com/in/muhammad-sameer-rehman</span>
              <ArrowUpRight className="w-3 h-3 no-print" />
            </a>
          </div>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            {profile.availability}
          </p>
        </header>

        {/* Summary */}
        <section className="space-y-3">
          <h3
            className="font-display text-sm font-bold tracking-wide"
            style={{ color: 'var(--ink-primary)' }}
          >
            Summary
          </h3>
          <div className="space-y-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {profile.aboutParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            <p className="font-medium" style={{ color: 'var(--ink-primary)' }}>
              {profile.philosophy}
            </p>
          </div>
        </section>

        {/* Technical Skills */}
        {visibleSkills.length > 0 && (
          <section
            className="pt-6 space-y-3"
            style={{ borderTop: '1px solid var(--border-hairline)' }}
          >
            <h3
              className="font-display text-sm font-bold tracking-wide"
              style={{ color: 'var(--ink-primary)' }}
            >
              Technical Skills
            </h3>
            <div className="space-y-2.5 text-sm">
              {visibleSkills.map((group) => (
                <div key={group.id} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <span
                    className="sm:col-span-4 font-semibold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {group.category}
                  </span>
                  <span className="sm:col-span-8" style={{ color: 'var(--ink-secondary)' }}>
                    {group.items.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Hands-On Projects */}
        {visibleProjects.length > 0 && (
          <section
            className="pt-6 space-y-5"
            style={{ borderTop: '1px solid var(--border-hairline)' }}
          >
            <h3
              className="font-display text-sm font-bold tracking-wide"
              style={{ color: 'var(--ink-primary)' }}
            >
              Selected Cloud Infrastructure Projects
            </h3>
            <div className="space-y-6">
              {visibleProjects.map((project) => (
                <div key={project.id} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4
                      className="font-display text-base font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {project.title}
                    </h4>
                    <span
                      className="font-mono-code text-xs tabular-nums"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {project.date}
                    </span>
                  </div>
                  <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {project.stack.join(' · ')}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {project.architecture}
                  </p>
                  {project.decisions.length > 0 && (
                    <ul
                      className="list-disc pl-5 space-y-1 text-sm"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {project.decisions.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {visibleCerts.length > 0 && (
          <section
            className="pt-6 space-y-4"
            style={{ borderTop: '1px solid var(--border-hairline)' }}
          >
            <h3
              className="font-display text-sm font-bold tracking-wide"
              style={{ color: 'var(--ink-primary)' }}
            >
              Licenses & Certifications
            </h3>
            <div className="space-y-4">
              {visibleCerts.map((cert) => (
                <div key={cert.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {cert.title} — {cert.issuer}
                    </h4>
                    <span
                      className="font-mono-code text-xs tabular-nums"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {cert.issuedDate}
                    </span>
                  </div>
                  {cert.credentialId && (
                    <p className="font-mono-code text-xs" style={{ color: 'var(--ink-muted)' }}>
                      Credential ID: {cert.credentialId}
                    </p>
                  )}
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        <section
          className="pt-6 space-y-2"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <h3
            className="font-display text-sm font-bold tracking-wide"
            style={{ color: 'var(--ink-primary)' }}
          >
            Education
          </h3>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
              {profile.education.institution}
            </p>
            <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              {profile.education.location}
            </span>
          </div>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {profile.education.focus} · {profile.education.status}
          </p>
        </section>
      </article>
    </div>
  );
}
