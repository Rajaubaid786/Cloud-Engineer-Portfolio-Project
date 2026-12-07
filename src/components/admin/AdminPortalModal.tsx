import { useRef, useState } from 'react';
import {
  X,
  Lock,
  Palette,
  Sliders,
  User,
  FolderKanban,
  BookOpen,
  Award,
  Clock,
  Inbox,
  Download,
  Upload,
  RotateCcw,
  Copy,
  Trash2,
  Check,
  Briefcase,
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { DESIGN_SYSTEMS } from '../../data/themes';
import { DEFAULT_DEMO_PASSWORD } from '../../data/defaultSiteConfig';
import { sha256Hex } from '../../utils/crypto';
import {
  BlogEditor,
  JourneyEditor,
  ProjectsEditor,
  ServicesEditor,
  SkillsAndCertsEditor,
} from './AdminContentEditors';
import { HomeSectionVisibility, PageVisibility } from '../../types/site';

type AdminTab =
  | 'themes'
  | 'visibility'
  | 'profile'
  | 'services'
  | 'projects'
  | 'blog'
  | 'skills'
  | 'journey'
  | 'deploy';

const TABS: { id: AdminTab; label: string; icon: typeof Palette }[] = [
  { id: 'themes', label: 'Design Systems', icon: Palette },
  { id: 'visibility', label: 'Pages & Toggles', icon: Sliders },
  { id: 'profile', label: 'Profile & Bio', icon: User },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'blog', label: 'Blog Notes', icon: BookOpen },
  { id: 'skills', label: 'Skills & Certs', icon: Award },
  { id: 'journey', label: 'Journey', icon: Clock },
  { id: 'deploy', label: 'Inbox & Deploy', icon: Inbox },
];

export function AdminPortalModal() {
  const {
    config,
    isAdminOpen,
    closeAdminPortal,
    setTheme,
    updateConfig,
    exportConfigJson,
    importConfigJson,
    resetConfig,
    pushToast,
  } = useSite();

  const [authenticated, setAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('themes');

  // Password change state
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [pwdFeedback, setPwdFeedback] = useState('');

  // Reset confirmation
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isAdminOpen) return null;

  const isUsingDemoPassword =
    config.adminPasswordHash === sha256Hex(DEFAULT_DEMO_PASSWORD);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (sha256Hex(passwordInput) === config.adminPasswordHash) {
      setAuthenticated(true);
      setAuthError('');
      setPasswordInput('');
      pushToast('Admin Studio unlocked.', 'success');
    } else {
      setAuthError('Incorrect password. Please try again.');
    }
  };

  const handleClose = () => {
    closeAdminPortal();
    setConfirmReset(false);
  };

  const handleLock = () => {
    setAuthenticated(false);
    closeAdminPortal();
    pushToast('Admin session locked.');
  };

  const handleDownloadJson = () => {
    const json = exportConfigJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'siteConfig.json';
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Exported siteConfig.json for GitHub / Netlify / Vercel.', 'success');
  };

  const handleCopyJson = () => {
    navigator.clipboard?.writeText(exportConfigJson());
    pushToast('Copied full siteConfig JSON to clipboard.', 'success');
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importConfigJson(String(reader.result ?? ''));
      if (!result.ok && result.error) {
        pushToast(result.error, 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (sha256Hex(currentPwd) !== config.adminPasswordHash) {
      setPwdFeedback('Current password does not match.');
      return;
    }
    if (newPwd.trim().length < 6) {
      setPwdFeedback('New password must be at least 6 characters.');
      return;
    }
    updateConfig((prev) => ({
      ...prev,
      adminPasswordHash: sha256Hex(newPwd.trim()),
    }));
    setCurrentPwd('');
    setNewPwd('');
    setPwdFeedback('Password updated and saved.');
    pushToast('Admin password updated.', 'success');
  };

  const togglePage = (key: keyof PageVisibility) => {
    updateConfig((prev) => ({
      ...prev,
      visibility: {
        ...prev.visibility,
        pages: {
          ...prev.visibility.pages,
          [key]: !prev.visibility.pages[key],
        },
      },
    }));
  };

  const toggleHomeSection = (key: keyof HomeSectionVisibility) => {
    updateConfig((prev) => ({
      ...prev,
      visibility: {
        ...prev.visibility,
        homeSections: {
          ...prev.visibility.homeSections,
          [key]: !prev.visibility.homeSections[key],
        },
      },
    }));
  };

  // Password Gate Screen
  if (!authenticated) {
    return (
      <div
        className="no-print fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.72)', backdropFilter: 'blur(6px)' }}
        onClick={handleClose}
        role="dialog"
        aria-modal="true"
        aria-label="Hidden admin login"
      >
        <div
          className="theme-card w-full max-w-md p-6 sm:p-8 space-y-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                <Lock className="w-3.5 h-3.5" />
                <span>Hidden Owner Access</span>
              </div>
              <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                Admin Portal
              </h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close login modal"
              className="p-1.5 cursor-pointer"
              style={{ color: 'var(--ink-muted)' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold"
                style={{ color: 'var(--ink-primary)' }}
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoFocus
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter admin password"
                className="theme-input w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            {isUsingDemoPassword && (
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Demo password:{' '}
                <code className="font-mono-code font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {DEFAULT_DEMO_PASSWORD}
                </code>{' '}
                (you can change this inside Admin → Inbox &amp; Deploy).
              </p>
            )}

            {authError && (
              <p className="text-xs font-medium" style={{ color: 'var(--danger)' }}>
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="theme-btn-primary w-full py-2.5 text-sm font-semibold cursor-pointer"
            >
              Unlock Admin Studio
            </button>
          </form>
        </div>
      </div>
    );
  }

  const unreadCount = config.messages.filter((m) => !m.read).length;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.72)', backdropFilter: 'blur(6px)' }}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Admin Studio"
    >
      <div
        className="theme-card w-full max-w-[1120px] h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Admin Header */}
        <div
          className="px-5 sm:px-6 py-4 flex items-center justify-between gap-4 shrink-0"
          style={{ borderBottom: '1px solid var(--border-hairline)' }}
        >
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold truncate" style={{ color: 'var(--ink-primary)' }}>
              Portfolio Admin Studio
            </h2>
            <p className="text-xs truncate" style={{ color: 'var(--ink-muted)' }}>
              Changes save automatically to browser storage · Export JSON to publish on Netlify or Vercel
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="theme-btn-secondary hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={handleLock}
              className="theme-btn-secondary px-3 py-1.5 text-xs font-medium cursor-pointer"
            >
              Lock
            </button>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close Admin Studio"
              className="p-1.5 cursor-pointer"
              style={{ color: 'var(--ink-muted)' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Studio Body */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
          {/* Sidebar Navigation */}
          <nav
            className="md:w-56 shrink-0 p-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto"
            style={{
              backgroundColor: 'var(--surface-subtle)',
              borderBottom: '1px solid var(--border-hairline)',
              borderRight: '1px solid var(--border-hairline)',
            }}
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center justify-between gap-2 px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    borderRadius: 'var(--radius-control)',
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </span>
                  {tab.id === 'deploy' && unreadCount > 0 && (
                    <span className="font-mono-code text-[11px] tabular-nums">
                      ({unreadCount})
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Active Editor Pane */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {/* TAB 1: DESIGN SYSTEMS */}
            {activeTab === 'themes' && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Switch Design System (6 Complete Themes)
                  </h3>
                  <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                    Click any system below to immediately update the entire portfolio&apos;s
                    palette, typography, corner geometry, and contrast tokens.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {DESIGN_SYSTEMS.map((ds) => {
                    const active = config.activeTheme === ds.id;
                    return (
                      <button
                        key={ds.id}
                        type="button"
                        onClick={() => {
                          setTheme(ds.id);
                          pushToast(`Switched design system to ${ds.name}.`, 'success');
                        }}
                        className="text-left p-5 transition-all cursor-pointer space-y-3"
                        style={{
                          backgroundColor: 'var(--surface)',
                          border: active
                            ? '2px solid var(--accent)'
                            : '1px solid var(--border-hairline)',
                          borderRadius: 'var(--radius-card)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p
                              className="font-display text-base font-bold"
                              style={{ color: 'var(--ink-primary)' }}
                            >
                              {ds.name}
                            </p>
                            <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                              {ds.inspiredBy} · {ds.mode} mode
                            </p>
                          </div>
                          {active && (
                            <span
                              className="inline-flex items-center gap-1 text-xs font-semibold"
                              style={{ color: 'var(--accent)' }}
                            >
                              <Check className="w-4 h-4" />
                              <span>Active</span>
                            </span>
                          )}
                        </div>

                        <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {ds.tagline}
                        </p>

                        <div className="flex items-center gap-2 pt-1">
                          {[
                            ds.swatches.canvas,
                            ds.swatches.surface,
                            ds.swatches.accent,
                            ds.swatches.ink,
                          ].map((hex, i) => (
                            <span
                              key={i}
                              className="w-6 h-6 rounded-sm"
                              style={{
                                backgroundColor: hex,
                                border: '1px solid var(--border-strong)',
                              }}
                              title={hex}
                            />
                          ))}
                          <span
                            className="font-mono-code text-[11px] ml-auto"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {ds.fonts.display}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: PAGES & SECTION VISIBILITY */}
            {activeTab === 'visibility' && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      Site Pages Visibility
                    </h3>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      Toggle any page on or off. Disabled pages automatically hide from the navbar, footer, and Command Palette.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {(
                      [
                        ['about', 'About Page'],
                        ['services', 'Services Page'],
                        ['portfolio', 'Portfolio Page'],
                        ['resume', 'ATS Resume Page'],
                        ['blog', 'Blog / Field Notes'],
                        ['terminal', 'Interactive Terminal'],
                        ['journey', 'Journey Changelog'],
                        ['infrastructure', 'Infrastructure Blueprint'],
                        ['designSystem', 'Design System Showcase'],
                        ['contact', 'Contact Page'],
                      ] as [keyof PageVisibility, string][]
                    ).map(([key, label]) => {
                      const enabled = config.visibility.pages[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => togglePage(key)}
                          className="theme-card px-4 py-3 flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <span className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
                            {label}
                          </span>
                          <span
                            className="font-mono-code text-xs font-semibold"
                            style={{ color: enabled ? 'var(--accent)' : 'var(--ink-muted)' }}
                          >
                            {enabled ? 'ON' : 'OFF'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="pt-6 space-y-4"
                  style={{ borderTop: '1px solid var(--border-hairline)' }}
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      Homepage Sections
                    </h3>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      Show or hide individual blocks on your landing page.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {(
                      [
                        ['hero', 'Hero Split'],
                        ['highlights', '4-Column Highlights Strip'],
                        ['services', 'Client Services Section'],
                        ['featuredProjects', 'Featured Projects'],
                        ['skills', 'Skills Matrix'],
                        ['certifications', 'Certifications & Education'],
                        ['latestPosts', 'Latest Field Notes'],
                        ['cta', 'Hiring CTA Banner'],
                      ] as [keyof HomeSectionVisibility, string][]
                    ).map(([key, label]) => {
                      const enabled = config.visibility.homeSections[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleHomeSection(key)}
                          className="theme-card px-4 py-3 flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <span className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
                            {label}
                          </span>
                          <span
                            className="font-mono-code text-xs font-semibold"
                            style={{ color: enabled ? 'var(--accent)' : 'var(--ink-muted)' }}
                          >
                            {enabled ? 'ON' : 'OFF'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: PROFILE & BIO */}
            {activeTab === 'profile' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Profile, Hero & Links
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    Updates sync across Home, About, Resume, Terminal, Footer, and Contact.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={config.profile.fullName}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          profile: { ...p.profile, fullName: e.target.value },
                        }))
                      }
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Navbar Brand Wordmark
                    </label>
                    <input
                      type="text"
                      value={config.profile.brandWordmark}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          profile: { ...p.profile, brandWordmark: e.target.value },
                        }))
                      }
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={config.profile.heroTitle}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        profile: { ...p.profile, heroTitle: e.target.value },
                      }))
                    }
                    className="theme-input w-full px-3 py-2 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    Hero Subtitle
                  </label>
                  <textarea
                    rows={2}
                    value={config.profile.heroSubtitle}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        profile: { ...p.profile, heroSubtitle: e.target.value },
                      }))
                    }
                    className="theme-input w-full px-3 py-2 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    LinkedIn Headline
                  </label>
                  <input
                    type="text"
                    value={config.profile.headline}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        profile: { ...p.profile, headline: e.target.value },
                      }))
                    }
                    className="theme-input w-full px-3 py-2 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Location
                    </label>
                    <input
                      type="text"
                      value={config.profile.location}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          profile: { ...p.profile, location: e.target.value },
                        }))
                      }
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Availability Statement
                    </label>
                    <input
                      type="text"
                      value={config.profile.availability}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          profile: { ...p.profile, availability: e.target.value },
                        }))
                      }
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Email
                    </label>
                    <input
                      type="email"
                      value={config.profile.email}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          profile: { ...p.profile, email: e.target.value },
                        }))
                      }
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={config.profile.linkedinUrl}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          profile: { ...p.profile, linkedinUrl: e.target.value },
                        }))
                      }
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={config.profile.githubUrl}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          profile: { ...p.profile, githubUrl: e.target.value },
                        }))
                      }
                      className="theme-input w-full px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    Engineering Philosophy
                  </label>
                  <input
                    type="text"
                    value={config.profile.philosophy}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        profile: { ...p.profile, philosophy: e.target.value },
                      }))
                    }
                    className="theme-input w-full px-3 py-2 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    Hero Portrait Image Path / URL
                  </label>
                  <input
                    type="text"
                    value={config.profile.heroImage}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        profile: { ...p.profile, heroImage: e.target.value },
                      }))
                    }
                    className="theme-input w-full px-3 py-2 text-xs font-mono-code"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    About Bio Paragraphs (separate paragraphs with a blank line)
                  </label>
                  <textarea
                    rows={6}
                    value={config.profile.aboutParagraphs.join('\n\n')}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        profile: {
                          ...p.profile,
                          aboutParagraphs: e.target.value
                            .split(/\n\s*\n/)
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                      }))
                    }
                    className="theme-input w-full px-3 py-2 text-sm"
                  />
                </div>
              </div>
            )}

            {/* TAB 4-8: CONTENT EDITORS */}
            {activeTab === 'services' && <ServicesEditor />}
            {activeTab === 'projects' && <ProjectsEditor />}
            {activeTab === 'blog' && <BlogEditor />}
            {activeTab === 'skills' && <SkillsAndCertsEditor />}
            {activeTab === 'journey' && <JourneyEditor />}

            {/* TAB 8: INBOX, STATIC DEPLOY EXPORT/IMPORT & SECURITY */}
            {activeTab === 'deploy' && (
              <div className="space-y-8">
                {/* Static Deployment Portability */}
                <section className="theme-card p-5 space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      Zero-Cost Static Deploy (GitHub + Netlify / Vercel)
                    </h3>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      Edits save automatically in your browser. Export your configuration JSON
                      anytime to back up your changes or sync them into your repository before
                      deploying on Netlify or Vercel for free.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadJson}
                      className="theme-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download siteConfig.json</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="theme-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy JSON</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="theme-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Import JSON</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="application/json,.json"
                      onChange={handleFileImport}
                      className="hidden"
                    />
                  </div>
                </section>

                {/* Contact Form Inbox */}
                <section className="space-y-3">
                  <h3 className="font-display text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Contact Form Inbox ({config.messages.length})
                  </h3>
                  {config.messages.length === 0 ? (
                    <div className="theme-card p-5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                      No local messages received yet. Submissions from the Contact page appear here.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {config.messages.map((msg) => (
                        <div key={msg.id} className="theme-card p-4 space-y-2">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                                {msg.name} · {msg.company}
                              </p>
                              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                                {msg.email} · {msg.roleType}
                                {msg.budget ? ` · ${msg.budget}` : ''}
                                {msg.timeline ? ` · ${msg.timeline}` : ''} ·{' '}
                                {new Date(msg.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                updateConfig((prev) => ({
                                  ...prev,
                                  messages: prev.messages.filter((m) => m.id !== msg.id),
                                }))
                              }
                              className="theme-btn-secondary p-1.5 cursor-pointer"
                              style={{ color: 'var(--danger)' }}
                              title="Delete message"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                            {msg.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Change Admin Password */}
                <section className="theme-card p-5 space-y-4">
                  <h3 className="font-display text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Change Admin Password
                  </h3>
                  <form onSubmit={handlePasswordChange} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        Current Password
                      </label>
                      <input
                        type="password"
                        value={currentPwd}
                        onChange={(e) => setCurrentPwd(e.target.value)}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        New Password (min 6 chars)
                      </label>
                      <input
                        type="password"
                        value={newPwd}
                        onChange={(e) => setNewPwd(e.target.value)}
                        className="theme-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="theme-btn-primary px-4 py-2 text-xs font-semibold h-[38px] cursor-pointer"
                    >
                      Update Password
                    </button>
                  </form>
                  {pwdFeedback && (
                    <p className="text-xs" style={{ color: 'var(--accent)' }}>
                      {pwdFeedback}
                    </p>
                  )}
                </section>

                {/* Reset Defaults */}
                <section
                  className="pt-4 flex flex-wrap items-center justify-between gap-3"
                  style={{ borderTop: '1px solid var(--border-hairline)' }}
                >
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    Need a clean slate? Restore the original LinkedIn profile &amp; starter entries.
                  </p>
                  {confirmReset ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          resetConfig();
                          setConfirmReset(false);
                        }}
                        className="px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                        style={{
                          backgroundColor: 'var(--danger)',
                          borderRadius: 'var(--radius-control)',
                        }}
                      >
                        Confirm Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="theme-btn-secondary px-3 py-2 text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="theme-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset to Defaults</span>
                    </button>
                  )}
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
