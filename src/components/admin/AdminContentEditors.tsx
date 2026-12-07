import { useState } from 'react';
import { Plus, Trash2, Eye, EyeOff, ChevronDown, ChevronUp } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import {
  BlogPost,
  CertificationItem,
  JourneyEntry,
  ProjectItem,
  ServiceItem,
  SkillGroup,
} from '../../types/site';

export function ServicesEditor() {
  const { config, updateConfig, pushToast } = useSite();
  const [expandedId, setExpandedId] = useState<string | null>(
    config.services[0]?.id ?? null
  );

  const addService = () => {
    const id = `svc-${Date.now()}`;
    const next: ServiceItem = {
      id,
      title: 'New Cloud Engineering Service',
      category: 'AWS Architecture',
      summary: 'Describe the cloud problem you solve and what clients receive.',
      deliverables: [
        'Clean infrastructure implementation & Git repository',
        'Security and IAM least-privilege review',
        'Handover documentation',
      ],
      timeline: '2–5 days',
      startingPrice: 'Project-based · From $200',
      visible: true,
    };
    updateConfig((prev) => ({ ...prev, services: [next, ...prev.services] }));
    setExpandedId(id);
    pushToast('Added new service offering.', 'success');
  };

  const patchService = (id: string, patch: Partial<ServiceItem>) => {
    updateConfig((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const deleteService = (id: string) => {
    updateConfig((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
    pushToast('Service removed.', 'default');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
            Services & Client Offerings ({config.services.length})
          </h3>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Add, edit, hide, or delete services clients can book directly from your portfolio.
          </p>
        </div>
        <button
          type="button"
          onClick={addService}
          className="theme-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Service</span>
        </button>
      </div>

      <div className="space-y-3">
        {config.services.map((svc) => {
          const open = expandedId === svc.id;
          return (
            <div key={svc.id} className="theme-card p-4 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(open ? null : svc.id)}
                  className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
                >
                  {open ? (
                    <ChevronUp className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: 'var(--ink-primary)' }}>
                      {svc.title}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {svc.category} · {svc.startingPrice} · {svc.visible ? 'Visible' : 'Hidden'}
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => patchService(svc.id, { visible: !svc.visible })}
                    className="theme-btn-secondary p-2 cursor-pointer"
                    title={svc.visible ? 'Hide service' : 'Show service'}
                  >
                    {svc.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteService(svc.id)}
                    className="theme-btn-secondary p-2 cursor-pointer"
                    style={{ color: 'var(--danger)' }}
                    title="Delete service"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {open && (
                <div
                  className="pt-4 space-y-3"
                  style={{ borderTop: '1px solid var(--border-hairline)' }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Service Title
                      </label>
                      <input
                        type="text"
                        value={svc.title}
                        onChange={(e) => patchService(svc.id, { title: e.target.value })}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Category
                      </label>
                      <input
                        type="text"
                        value={svc.category}
                        onChange={(e) => patchService(svc.id, { category: e.target.value })}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Pricing / Engagement Label
                      </label>
                      <input
                        type="text"
                        value={svc.startingPrice}
                        onChange={(e) => patchService(svc.id, { startingPrice: e.target.value })}
                        placeholder="Project-based · From $250"
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Typical Delivery Timeline
                      </label>
                      <input
                        type="text"
                        value={svc.timeline}
                        onChange={(e) => patchService(svc.id, { timeline: e.target.value })}
                        placeholder="3–5 days"
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Service Description
                    </label>
                    <textarea
                      rows={2}
                      value={svc.summary}
                      onChange={(e) => patchService(svc.id, { summary: e.target.value })}
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Deliverables (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={svc.deliverables.join('\n')}
                      onChange={(e) =>
                        patchService(svc.id, {
                          deliverables: e.target.value
                            .split('\n')
                            .map((line) => line.trim())
                            .filter(Boolean),
                        })
                      }
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectsEditor() {
  const { config, updateConfig, pushToast } = useSite();
  const [expandedId, setExpandedId] = useState<string | null>(
    config.projects[0]?.id ?? null
  );

  const addProject = () => {
    const id = `proj-${Date.now()}`;
    const newProject: ProjectItem = {
      id,
      slug: `project-${Date.now()}`,
      title: 'New Cloud Infrastructure Project',
      category: 'AWS & Terraform',
      summary: 'Describe the cloud problem solved, AWS services used, and automation impact.',
      date: String(new Date().getFullYear()),
      stack: ['AWS', 'Terraform', 'Linux'],
      architecture: 'Explain your VPC, compute, IAM, and observability design.',
      decisions: ['Document your primary architectural trade-off here.'],
      outcome: 'Quantify reliability, deployment speed, or security outcomes.',
      codeSnippetTitle: 'main.tf',
      codeSnippet: '',
      repoUrl: config.profile.githubUrl,
      liveUrl: '',
      image: '/src/assets/images/project_aws_vpc_terraform_1796656425896.jpg',
      featured: true,
      isPlaceholder: false,
      visible: true,
    };
    updateConfig((prev) => ({ ...prev, projects: [newProject, ...prev.projects] }));
    setExpandedId(id);
    pushToast('Added new project draft.', 'success');
  };

  const patchProject = (id: string, patch: Partial<ProjectItem>) => {
    updateConfig((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const deleteProject = (id: string) => {
    updateConfig((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
    pushToast('Project removed.', 'default');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
            Portfolio Projects ({config.projects.length})
          </h3>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Edit starter entries, toggle visibility, or remove them once your live repos are ready.
          </p>
        </div>
        <button
          type="button"
          onClick={addProject}
          className="theme-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      <div className="space-y-3">
        {config.projects.map((proj) => {
          const open = expandedId === proj.id;
          return (
            <div key={proj.id} className="theme-card p-4 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(open ? null : proj.id)}
                  className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
                >
                  {open ? (
                    <ChevronUp className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: 'var(--ink-primary)' }}>
                      {proj.title}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {proj.category} · {proj.visible ? 'Visible' : 'Hidden'}
                      {proj.isPlaceholder ? ' · Starter Placeholder' : ''}
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => patchProject(proj.id, { visible: !proj.visible })}
                    className="theme-btn-secondary p-2 cursor-pointer"
                    title={proj.visible ? 'Hide project' : 'Show project'}
                  >
                    {proj.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProject(proj.id)}
                    className="theme-btn-secondary p-2 cursor-pointer"
                    style={{ color: 'var(--danger)' }}
                    title="Delete project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {open && (
                <div
                  className="pt-4 space-y-3"
                  style={{ borderTop: '1px solid var(--border-hairline)' }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Title
                      </label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => patchProject(proj.id, { title: e.target.value })}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Category
                      </label>
                      <input
                        type="text"
                        value={proj.category}
                        onChange={(e) => patchProject(proj.id, { category: e.target.value })}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Summary
                    </label>
                    <textarea
                      rows={2}
                      value={proj.summary}
                      onChange={(e) => patchProject(proj.id, { summary: e.target.value })}
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Architecture Overview
                    </label>
                    <textarea
                      rows={3}
                      value={proj.architecture}
                      onChange={(e) => patchProject(proj.id, { architecture: e.target.value })}
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Tech Stack (comma separated)
                      </label>
                      <input
                        type="text"
                        value={proj.stack.join(', ')}
                        onChange={(e) =>
                          patchProject(proj.id, {
                            stack: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Repository URL
                      </label>
                      <input
                        type="url"
                        value={proj.repoUrl}
                        onChange={(e) => patchProject(proj.id, { repoUrl: e.target.value })}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Key Engineering Decisions (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={proj.decisions.join('\n')}
                      onChange={(e) =>
                        patchProject(proj.id, {
                          decisions: e.target.value
                            .split('\n')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Code Snippet (Terraform / Bash / Dockerfile)
                    </label>
                    <textarea
                      rows={4}
                      value={proj.codeSnippet}
                      onChange={(e) => patchProject(proj.id, { codeSnippet: e.target.value })}
                      className="theme-input w-full px-3 py-2 text-xs font-mono-code"
                    />
                  </div>

                  <label className="inline-flex items-center gap-2 text-xs cursor-pointer" style={{ color: 'var(--ink-secondary)' }}>
                    <input
                      type="checkbox"
                      checked={proj.isPlaceholder}
                      onChange={(e) =>
                        patchProject(proj.id, { isPlaceholder: e.target.checked })
                      }
                    />
                    <span>Mark as starter placeholder</span>
                  </label>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BlogEditor() {
  const { config, updateConfig, pushToast } = useSite();
  const [expandedId, setExpandedId] = useState<string | null>(config.posts[0]?.id ?? null);

  const addPost = () => {
    const id = `post-${Date.now()}`;
    const newPost: BlogPost = {
      id,
      slug: `field-note-${Date.now()}`,
      title: 'New Cloud Engineering Field Note',
      series: 'AWS Notes',
      date: '2026',
      readTime: '3 min read',
      summary: 'Brief overview of the operational concept or architecture pattern.',
      topics: ['AWS', 'Linux'],
      isPlaceholder: false,
      visible: true,
      sections: [
        {
          heading: 'Overview',
          body: 'Write your technical walkthrough here.',
        },
      ],
    };
    updateConfig((prev) => ({ ...prev, posts: [newPost, ...prev.posts] }));
    setExpandedId(id);
    pushToast('Created new article draft.', 'success');
  };

  const patchPost = (id: string, patch: Partial<BlogPost>) => {
    updateConfig((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const deletePost = (id: string) => {
    updateConfig((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== id),
    }));
    pushToast('Article deleted.', 'default');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
            Blog & Field Notes ({config.posts.length})
          </h3>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Publish technical write-ups, hide drafts, or remove starter notes.
          </p>
        </div>
        <button
          type="button"
          onClick={addPost}
          className="theme-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Article</span>
        </button>
      </div>

      <div className="space-y-3">
        {config.posts.map((post) => {
          const open = expandedId === post.id;
          return (
            <div key={post.id} className="theme-card p-4 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(open ? null : post.id)}
                  className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
                >
                  {open ? (
                    <ChevronUp className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: 'var(--ink-primary)' }}>
                      {post.title}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {post.series} · {post.visible ? 'Published' : 'Hidden'}
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => patchPost(post.id, { visible: !post.visible })}
                    className="theme-btn-secondary p-2 cursor-pointer"
                    title={post.visible ? 'Hide article' : 'Publish article'}
                  >
                    {post.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePost(post.id)}
                    className="theme-btn-secondary p-2 cursor-pointer"
                    style={{ color: 'var(--danger)' }}
                    title="Delete article"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {open && (
                <div
                  className="pt-4 space-y-3"
                  style={{ borderTop: '1px solid var(--border-hairline)' }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Article Title
                      </label>
                      <input
                        type="text"
                        value={post.title}
                        onChange={(e) => patchPost(post.id, { title: e.target.value })}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Series
                      </label>
                      <input
                        type="text"
                        value={post.series}
                        onChange={(e) => patchPost(post.id, { series: e.target.value })}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Date
                      </label>
                      <input
                        type="text"
                        value={post.date}
                        onChange={(e) => patchPost(post.id, { date: e.target.value })}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Read Time
                      </label>
                      <input
                        type="text"
                        value={post.readTime}
                        onChange={(e) => patchPost(post.id, { readTime: e.target.value })}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Topics (comma separated)
                      </label>
                      <input
                        type="text"
                        value={post.topics.join(', ')}
                        onChange={(e) =>
                          patchPost(post.id, {
                            topics: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Summary
                    </label>
                    <textarea
                      rows={2}
                      value={post.summary}
                      onChange={(e) => patchPost(post.id, { summary: e.target.value })}
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Lead Section Body
                    </label>
                    <textarea
                      rows={4}
                      value={post.sections[0]?.body ?? ''}
                      onChange={(e) => {
                        const updated = [...post.sections];
                        if (updated[0]) {
                          updated[0] = { ...updated[0], body: e.target.value };
                        } else {
                          updated.push({ heading: 'Overview', body: e.target.value });
                        }
                        patchPost(post.id, { sections: updated });
                      }}
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SkillsAndCertsEditor() {
  const { config, updateConfig, pushToast } = useSite();

  const addSkillGroup = () => {
    const item: SkillGroup = {
      id: `skill-${Date.now()}`,
      category: 'New Skill Domain',
      summary: 'Brief summary of your hands-on proficiency.',
      items: ['AWS', 'Linux'],
      visible: true,
    };
    updateConfig((prev) => ({ ...prev, skills: [...prev.skills, item] }));
    pushToast('Added skill group.', 'success');
  };

  const patchSkill = (id: string, patch: Partial<SkillGroup>) => {
    updateConfig((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const deleteSkill = (id: string) => {
    updateConfig((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  const addCert = () => {
    const cert: CertificationItem = {
      id: `cert-${Date.now()}`,
      title: 'New Certification',
      issuer: 'Issuing Organization',
      status: 'earned',
      issuedDate: '2026',
      credentialId: '',
      credentialUrl: '',
      description: 'Scope and skills verified by this certification.',
      skills: ['Cloud'],
      visible: true,
    };
    updateConfig((prev) => ({ ...prev, certifications: [cert, ...prev.certifications] }));
    pushToast('Added certification.', 'success');
  };

  const patchCert = (id: string, patch: Partial<CertificationItem>) => {
    updateConfig((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const deleteCert = (id: string) => {
    updateConfig((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  return (
    <div className="space-y-8">
      {/* Skill Groups */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
            Skill Groups ({config.skills.length})
          </h3>
          <button
            type="button"
            onClick={addSkillGroup}
            className="theme-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Group</span>
          </button>
        </div>

        <div className="space-y-3">
          {config.skills.map((group) => (
            <div key={group.id} className="theme-card p-4 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  value={group.category}
                  onChange={(e) => patchSkill(group.id, { category: e.target.value })}
                  className="theme-input flex-1 px-3 py-1.5 text-sm font-semibold"
                />
                <button
                  type="button"
                  onClick={() => patchSkill(group.id, { visible: !group.visible })}
                  className="theme-btn-secondary p-2 cursor-pointer"
                  title={group.visible ? 'Hide group' : 'Show group'}
                >
                  {group.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => deleteSkill(group.id)}
                  className="theme-btn-secondary p-2 cursor-pointer"
                  style={{ color: 'var(--danger)' }}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                value={group.items.join(', ')}
                onChange={(e) =>
                  patchSkill(group.id, {
                    items: e.target.value
                      .split(',')
                      .map((i) => i.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="Comma-separated skills"
                className="theme-input w-full px-3 py-1.5 text-xs"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div
        className="pt-6 space-y-4"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
            Certifications & Roadmap ({config.certifications.length})
          </h3>
          <button
            type="button"
            onClick={addCert}
            className="theme-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Certification</span>
          </button>
        </div>

        <div className="space-y-3">
          {config.certifications.map((cert) => (
            <div key={cert.id} className="theme-card p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={cert.title}
                  onChange={(e) => patchCert(cert.id, { title: e.target.value })}
                  className="theme-input flex-1 px-3 py-1.5 text-sm font-semibold"
                />
                <select
                  value={cert.status}
                  onChange={(e) =>
                    patchCert(cert.id, {
                      status: e.target.value as 'earned' | 'in-progress',
                    })
                  }
                  className="theme-input px-2.5 py-1.5 text-xs"
                >
                  <option value="earned">Earned</option>
                  <option value="in-progress">In Progress</option>
                </select>
                <button
                  type="button"
                  onClick={() => patchCert(cert.id, { visible: !cert.visible })}
                  className="theme-btn-secondary p-2 cursor-pointer"
                >
                  {cert.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => deleteCert(cert.id)}
                  className="theme-btn-secondary p-2 cursor-pointer"
                  style={{ color: 'var(--danger)' }}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={cert.issuer}
                  onChange={(e) => patchCert(cert.id, { issuer: e.target.value })}
                  placeholder="Issuer"
                  className="theme-input px-3 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={cert.issuedDate}
                  onChange={(e) => patchCert(cert.id, { issuedDate: e.target.value })}
                  placeholder="Issued date"
                  className="theme-input px-3 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={cert.credentialId}
                  onChange={(e) => patchCert(cert.id, { credentialId: e.target.value })}
                  placeholder="Credential ID"
                  className="theme-input px-3 py-1.5 text-xs font-mono-code"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function JourneyEditor() {
  const { config, updateConfig, pushToast } = useSite();

  const addEntry = () => {
    const entry: JourneyEntry = {
      id: `journey-${Date.now()}`,
      date: '2026',
      version: 'v1.1',
      category: 'Milestone',
      title: 'New Engineering Milestone',
      summary: 'Summarize what changed or what you achieved.',
      highlights: ['Key technical highlight'],
      isPlaceholder: false,
      visible: true,
    };
    updateConfig((prev) => ({ ...prev, journey: [entry, ...prev.journey] }));
    pushToast('Added journey entry.', 'success');
  };

  const patchEntry = (id: string, patch: Partial<JourneyEntry>) => {
    updateConfig((prev) => ({
      ...prev,
      journey: prev.journey.map((j) => (j.id === id ? { ...j, ...patch } : j)),
    }));
  };

  const deleteEntry = (id: string) => {
    updateConfig((prev) => ({
      ...prev,
      journey: prev.journey.filter((j) => j.id !== id),
    }));
    pushToast('Journey entry removed.', 'default');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
            Journey Changelog ({config.journey.length})
          </h3>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Log new certifications, AWS projects, or site releases.
          </p>
        </div>
        <button
          type="button"
          onClick={addEntry}
          className="theme-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Entry</span>
        </button>
      </div>

      <div className="space-y-3">
        {config.journey.map((entry) => (
          <div key={entry.id} className="theme-card p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={entry.title}
                onChange={(e) => patchEntry(entry.id, { title: e.target.value })}
                className="theme-input flex-1 px-3 py-1.5 text-sm font-semibold"
              />
              <button
                type="button"
                onClick={() => patchEntry(entry.id, { visible: !entry.visible })}
                className="theme-btn-secondary p-2 cursor-pointer"
              >
                {entry.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => deleteEntry(entry.id)}
                className="theme-btn-secondary p-2 cursor-pointer"
                style={{ color: 'var(--danger)' }}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                value={entry.version}
                onChange={(e) => patchEntry(entry.id, { version: e.target.value })}
                placeholder="Version (v1.0)"
                className="theme-input px-3 py-1.5 text-xs font-mono-code"
              />
              <input
                type="text"
                value={entry.date}
                onChange={(e) => patchEntry(entry.id, { date: e.target.value })}
                placeholder="Date"
                className="theme-input px-3 py-1.5 text-xs"
              />
              <select
                value={entry.category}
                onChange={(e) =>
                  patchEntry(entry.id, {
                    category: e.target.value as JourneyEntry['category'],
                  })
                }
                className="theme-input px-3 py-1.5 text-xs"
              >
                <option value="Release">Release</option>
                <option value="Certification">Certification</option>
                <option value="Milestone">Milestone</option>
                <option value="Architecture">Architecture</option>
              </select>
            </div>
            <textarea
              rows={2}
              value={entry.summary}
              onChange={(e) => patchEntry(entry.id, { summary: e.target.value })}
              className="theme-input w-full px-3 py-1.5 text-xs"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
