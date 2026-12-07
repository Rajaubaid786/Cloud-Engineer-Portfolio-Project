import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ProjectItem } from '../types/site';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectDetailModal } from '../components/ProjectDetailModal';

export function PortfolioPage() {
  const { config } = useSite();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(
    () => config.projects.filter((p) => p.visible),
    [config.projects]
  );

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    visibleProjects.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [visibleProjects]);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return visibleProjects;
    return visibleProjects.filter((p) => p.category === activeCategory);
  }, [visibleProjects, activeCategory]);

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 space-y-12">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
          Portfolio · Infrastructure & Automation
        </p>
        <h1
          className="font-display font-bold tracking-tight text-balance"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3rem)',
            color: 'var(--ink-primary)',
          }}
        >
          Hands-On Cloud Architectures & Tooling
        </h1>
        <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Multi-tier AWS designs, Terraform modules, containerized deployments, and Bash
          automation workflows. Click any project to inspect architecture notes and code.
        </p>
      </header>

      {/* Interactive Segmented Category Filter */}
      {categories.length > 1 && (
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1"
          style={{
            backgroundColor: 'var(--surface-subtle)',
            border: '1px solid var(--border-hairline)',
            borderRadius: 'var(--radius-control)',
          }}
          role="tablist"
          aria-label="Filter projects by category"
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

      {/* Projects Grid */}
      {filtered.length === 0 ? (
        <div className="theme-card p-10 text-center space-y-2">
          <p className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
            No projects in this view yet
          </p>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Add real repositories or toggle starter entries inside the Admin Portal.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="theme-card overflow-hidden flex flex-col justify-between group cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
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
                  <h2
                    className="font-display text-xl font-semibold tracking-tight"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {project.title}
                  </h2>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {project.summary}
                  </p>
                </div>
              </div>

              <div
                className="px-6 py-4 flex items-center justify-between gap-4 text-xs"
                style={{ borderTop: '1px solid var(--border-hairline)' }}
              >
                <span className="truncate" style={{ color: 'var(--ink-muted)' }}>
                  {project.stack.join(' · ')}
                </span>
                <span
                  className="inline-flex items-center gap-1 font-semibold whitespace-nowrap shrink-0"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>Architecture</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
