import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Terminal, Check } from 'lucide-react';
import { isPageEnabled, useSite } from '../context/SiteContext';
import { ProjectItem } from '../types/site';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectDetailModal } from '../components/ProjectDetailModal';

export function HomePage() {
  const { config, navigate, openServiceRequest } = useSite();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { profile, visibility } = config;
  const sections = visibility.homeSections;

  const visibleServices = config.services.filter((s) => s.visible);
  const featuredProjects = config.projects.filter((p) => p.visible).slice(0, 2);
  const visibleSkills = config.skills.filter((s) => s.visible);
  const latestPosts = config.posts.filter((p) => p.visible).slice(0, 2);
  const visibleCerts = config.certifications.filter((c) => c.visible);

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
      {/* 01. Split-Screen Hero */}
      {sections.hero && (
        <section className="pt-12 sm:pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <p
                  className="text-sm font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  {profile.roleTitle} · {profile.location}
                </p>

                <h1
                  className="font-display font-bold tracking-tight text-balance leading-[1.08]"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {profile.heroTitle}
                </h1>

                <p
                  className="text-base sm:text-lg leading-relaxed max-w-[60ch]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {profile.heroSubtitle}
                </p>

                <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
                  {profile.availability}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {isPageEnabled(config, 'services') ? (
                  <button
                    type="button"
                    onClick={() => openServiceRequest()}
                    className="theme-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  isPageEnabled(config, 'contact') && (
                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="theme-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <span>Hire or Connect</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )
                )}

                {isPageEnabled(config, 'resume') && (
                  <button
                    type="button"
                    onClick={() => navigate('resume')}
                    className="theme-btn-secondary inline-flex items-center gap-2 px-5 py-3 text-sm font-medium whitespace-nowrap cursor-pointer"
                  >
                    <span>ATS Resume</span>
                  </button>
                )}

                {isPageEnabled(config, 'terminal') && (
                  <button
                    type="button"
                    onClick={() => navigate('terminal')}
                    className="theme-btn-secondary inline-flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap cursor-pointer"
                  >
                    <Terminal className="w-4 h-4" />
                    <span>Terminal</span>
                  </button>
                )}
              </div>
            </div>

            {/* Matching-height portrait anchor */}
            <div className="lg:col-span-5 flex">
              <div
                className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-auto lg:min-h-[410px] lg:h-full overflow-hidden"
                style={{
                  borderRadius: 'var(--radius-card)',
                  border: '1px solid var(--border-hairline)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <ResilientImage
                  src={profile.heroImage}
                  alt={`Portrait of ${profile.fullName}, ${profile.roleTitle}`}
                  title={profile.fullName}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                  <p className="text-sm font-semibold text-white">
                    {profile.fullName}
                  </p>
                  <p className="font-mono-code text-xs text-white/90">
                    AWS · Terraform · Docker · Linux · Bash
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column Highlights Strip directly below Hero Split */}
          {sections.highlights && profile.highlights.length > 0 && (
            <div
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8"
              style={{ borderTop: '1px solid var(--border-hairline)' }}
            >
              {profile.highlights.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {item.label}
                  </p>
                  <p
                    className="font-display text-lg font-semibold tabular-nums"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {item.value}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 01B. Cloud Engineering Services & Direct Client Work */}
      {sections.services && visibleServices.length > 0 && (
        <section
          className="py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                Client Services
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance"
                style={{ color: 'var(--ink-primary)' }}
              >
                Cloud & DevOps Services You Can Book Directly
              </h2>
            </div>
            {isPageEnabled(config, 'services') && (
              <button
                type="button"
                onClick={() => navigate('services')}
                className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap cursor-pointer hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                <span>Explore all services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleServices.map((svc, idx) => (
              <article
                key={svc.id}
                className="theme-card p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-3">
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
                  <h3
                    className="font-display text-lg font-semibold tracking-tight"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {svc.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {svc.summary}
                  </p>
                  {svc.deliverables.length > 0 && (
                    <ul className="space-y-1.5 pt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                      {svc.deliverables.slice(0, 3).map((d, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 mt-0.5 shrink-0"
                            style={{ color: 'var(--accent)' }}
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div
                  className="pt-4 flex flex-wrap items-center justify-between gap-3"
                  style={{ borderTop: '1px solid var(--border-hairline)' }}
                >
                  <span
                    className="font-mono-code text-xs font-semibold tabular-nums"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {svc.startingPrice}
                  </span>
                  <button
                    type="button"
                    onClick={() => openServiceRequest(svc.title)}
                    className="theme-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    <span>Request Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 02. Featured Projects */}
      {sections.featuredProjects && isPageEnabled(config, 'portfolio') && (
        <section
          className="py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                Selected Work
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance"
                style={{ color: 'var(--ink-primary)' }}
              >
                Cloud Architectures & Automation
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('portfolio')}
              className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap cursor-pointer hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              <span>All projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {featuredProjects.length === 0 ? (
            <div className="theme-card p-8 text-center">
              <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                No projects are currently visible. Add or enable projects from the Admin Portal.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  className="theme-card overflow-hidden flex flex-col justify-between group cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
                  onClick={() => setSelectedProject(project)}
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden">
                      <ResilientImage
                        src={project.image}
                        alt={project.title}
                        title={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {project.category} · {project.date}
                        {project.isPlaceholder ? ' · Starter Entry' : ''}
                      </p>
                      <h3
                        className="font-display text-xl font-semibold tracking-tight"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {project.summary}
                      </p>
                    </div>
                  </div>
                  <div
                    className="px-6 py-4 flex items-center justify-between gap-4 text-xs"
                    style={{ borderTop: '1px solid var(--border-hairline)' }}
                  >
                    <span className="truncate" style={{ color: 'var(--ink-muted)' }}>
                      {project.stack.slice(0, 4).join(' · ')}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 font-semibold whitespace-nowrap shrink-0"
                      style={{ color: 'var(--accent)' }}
                    >
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 03. Technical Capabilities Matrix */}
      {sections.skills && visibleSkills.length > 0 && (
        <section
          className="py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                Core Competencies
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance"
                style={{ color: 'var(--ink-primary)' }}
              >
                Infrastructure Stack & Tooling
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {profile.philosophy}
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {visibleSkills.map((group) => (
                <div key={group.id} className="theme-card p-6 space-y-3">
                  <h3
                    className="font-display text-base font-semibold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {group.category}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {group.summary}
                  </p>
                  <p
                    className="text-sm font-medium leading-relaxed pt-1"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 04. Certifications & Education */}
      {sections.certifications && visibleCerts.length > 0 && (
        <section
          className="py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                Credentials & Learning Track
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: 'var(--ink-primary)' }}
              >
                Certifications & Education
              </h2>
            </div>
            {isPageEnabled(config, 'about') && (
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap cursor-pointer hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                <span>Full background</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
            {visibleCerts.map((cert) => (
              <div
                key={cert.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="md:col-span-3 space-y-1">
                  <p
                    className="text-xs font-semibold"
                    style={{
                      color: cert.status === 'earned' ? 'var(--accent)' : 'var(--ink-muted)',
                    }}
                  >
                    {cert.status === 'earned' ? 'Earned Credential' : 'In Progress'}
                  </p>
                  <p
                    className="font-mono-code text-xs tabular-nums"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {cert.issuedDate}
                  </p>
                </div>
                <div className="md:col-span-6 space-y-1.5">
                  <h3
                    className="font-display text-base font-semibold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {cert.title}
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {cert.issuer}
                    {cert.credentialId ? ` · ID: ${cert.credentialId}` : ''}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {cert.description}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {cert.skills.join(' · ')}
                  </p>
                </div>
              </div>
            ))}

            {/* Education Row */}
            <div
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="md:col-span-3 space-y-1">
                <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  Education
                </p>
                <p className="font-mono-code text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  {profile.education.status}
                </p>
              </div>
              <div className="md:col-span-6 space-y-1">
                <h3
                  className="font-display text-base font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {profile.education.institution}
                </h3>
                <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {profile.education.focus} · {profile.education.location}
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {profile.connectionsLabel}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 05. Latest Technical Field Notes */}
      {sections.latestPosts && isPageEnabled(config, 'blog') && latestPosts.length > 0 && (
        <section
          className="py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                Technical Writing
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: 'var(--ink-primary)' }}
              >
                Field Notes & Engineering Logs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('blog')}
              className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap cursor-pointer hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              <span>Read all notes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => navigate('blog', { postSlug: post.slug })}
                className="theme-card p-6 space-y-3 cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
              >
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {post.series} · {post.date} · {post.readTime}
                </p>
                <h3
                  className="font-display text-lg font-semibold tracking-tight"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {post.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {post.summary}
                </p>
                <p className="text-xs pt-2 font-medium" style={{ color: 'var(--accent)' }}>
                  Read article →
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 06. Engineering Meta Strip & Direct Hiring CTA */}
      {sections.cta && (
        <section
          className="py-16"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="theme-card p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                {profile.availability}
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance"
                style={{ color: 'var(--ink-primary)' }}
              >
                Looking for a Cloud Engineer who values clean infrastructure and IAM hygiene?
              </h2>
              <p
                className="text-sm sm:text-base max-w-2xl leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Inspect how this portfolio is engineered on the Infrastructure page, try the
                interactive CLI terminal, or send a message directly.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              {isPageEnabled(config, 'contact') && (
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="theme-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              {isPageEnabled(config, 'infrastructure') && (
                <button
                  type="button"
                  onClick={() => navigate('infrastructure')}
                  className="theme-btn-secondary inline-flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap cursor-pointer"
                >
                  <span>Site Infrastructure</span>
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
