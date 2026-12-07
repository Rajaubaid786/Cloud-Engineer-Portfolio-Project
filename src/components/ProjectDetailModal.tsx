import { useEffect, useState } from 'react';
import { X, Copy, Check, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types/site';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(project.codeSnippet);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.65)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="theme-card w-full max-w-3xl max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 sm:h-64 overflow-hidden">
          <ResilientImage
            src={project.image}
            alt={project.title}
            title={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
            style={{ borderRadius: 'var(--radius-control)' }}
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <p className="text-xs text-white/80">
              {project.category} · {project.date}
              {project.isPlaceholder ? ' · Starter Template' : ''}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-1 text-balance">
              {project.title}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          <div className="space-y-2">
            <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              Stack
            </p>
            <p className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
              Architecture Overview
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {project.architecture}
            </p>
          </div>

          {project.decisions.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                Key Engineering Decisions
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
                {project.decisions.map((decision, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span
                      className="font-mono-code text-xs mt-1 shrink-0"
                      style={{ color: 'var(--accent)' }}
                    >
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{decision}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.codeSnippet && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-4">
                <span
                  className="font-mono-code text-xs font-medium"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {project.codeSnippetTitle || 'configuration'}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="theme-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy snippet'}</span>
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
                <code>{project.codeSnippet}</code>
              </pre>
            </div>
          )}

          <div
            className="pt-5 flex flex-wrap items-center justify-between gap-4"
            style={{ borderTop: '1px solid var(--border-hairline)' }}
          >
            <p className="text-xs max-w-md" style={{ color: 'var(--ink-muted)' }}>
              {project.outcome}
            </p>
            <div className="flex items-center gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Repository</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-btn-secondary inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium whitespace-nowrap"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
