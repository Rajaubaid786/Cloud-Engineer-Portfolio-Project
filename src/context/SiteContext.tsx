import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  ContactMessage,
  DesignSystemId,
  PageId,
  SiteConfig,
} from '../types/site';
import { DEFAULT_SITE_CONFIG } from '../data/defaultSiteConfig';

const STORAGE_KEY = 'sameer_cloud_portfolio_config_v1';

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'default' | 'success' | 'error';
}

interface SiteContextValue {
  config: SiteConfig;
  currentPage: PageId;
  activePostSlug: string | null;
  navigate: (page: PageId, opts?: { postSlug?: string }) => void;
  updateConfig: (updater: (prev: SiteConfig) => SiteConfig) => void;
  setTheme: (theme: DesignSystemId) => void;
  addContactMessage: (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) => void;
  resetConfig: () => void;
  importConfigJson: (raw: string) => { ok: boolean; error?: string };
  exportConfigJson: () => string;
  isCommandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  isAdminOpen: boolean;
  openAdminPortal: () => void;
  closeAdminPortal: () => void;
  serviceRequestTitle: string | null;
  openServiceRequest: (serviceTitle?: string) => void;
  closeServiceRequest: () => void;
  toasts: ToastItem[];
  pushToast: (message: string, tone?: 'default' | 'success' | 'error') => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'portfolio',
  'resume',
  'journey',
  'blog',
  'terminal',
  'infrastructure',
  'design-system',
  'contact',
];

function parseHashRoute(): { page: PageId; postSlug: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home', postSlug: null };
  const [segment, sub] = raw.split('/');
  if (segment === 'blog' && sub) {
    return { page: 'blog', postSlug: decodeURIComponent(sub) };
  }
  if (VALID_PAGES.includes(segment as PageId)) {
    return { page: segment as PageId, postSlug: null };
  }
  return { page: 'home', postSlug: null };
}

function mergeWithDefaults(parsed: Partial<SiteConfig>): SiteConfig {
  const legacyHeroPath = '/src/assets/images/hero_cloud_architecture_1796656426543.jpg';
  const savedHero = parsed.profile?.heroImage;
  const resolvedHeroImage =
    !savedHero || savedHero === legacyHeroPath
      ? DEFAULT_SITE_CONFIG.profile.heroImage
      : savedHero;

  return {
    ...DEFAULT_SITE_CONFIG,
    ...parsed,
    visibility: {
      pages: {
        ...DEFAULT_SITE_CONFIG.visibility.pages,
        ...(parsed.visibility?.pages ?? {}),
      },
      homeSections: {
        ...DEFAULT_SITE_CONFIG.visibility.homeSections,
        ...(parsed.visibility?.homeSections ?? {}),
      },
    },
    profile: {
      ...DEFAULT_SITE_CONFIG.profile,
      ...(parsed.profile ?? {}),
      heroImage: resolvedHeroImage,
      education: {
        ...DEFAULT_SITE_CONFIG.profile.education,
        ...(parsed.profile?.education ?? {}),
      },
      highlights: parsed.profile?.highlights ?? DEFAULT_SITE_CONFIG.profile.highlights,
      aboutParagraphs:
        parsed.profile?.aboutParagraphs ?? DEFAULT_SITE_CONFIG.profile.aboutParagraphs,
    },
    services: Array.isArray(parsed.services)
      ? parsed.services
      : DEFAULT_SITE_CONFIG.services,
    skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_SITE_CONFIG.skills,
    certifications: Array.isArray(parsed.certifications)
      ? parsed.certifications
      : DEFAULT_SITE_CONFIG.certifications,
    projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_SITE_CONFIG.projects,
    posts: Array.isArray(parsed.posts) ? parsed.posts : DEFAULT_SITE_CONFIG.posts,
    journey: Array.isArray(parsed.journey) ? parsed.journey : DEFAULT_SITE_CONFIG.journey,
    infrastructure: Array.isArray(parsed.infrastructure)
      ? parsed.infrastructure
      : DEFAULT_SITE_CONFIG.infrastructure,
    messages: Array.isArray(parsed.messages) ? parsed.messages : [],
  };
}

function loadInitialConfig(): SiteConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    return mergeWithDefaults(parsed);
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export function isPageEnabled(config: SiteConfig, page: PageId): boolean {
  if (page === 'home') return true;
  if (page === 'design-system') return config.visibility.pages.designSystem;
  return config.visibility.pages[page];
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(() => loadInitialConfig());
  const [routeState, setRouteState] = useState<{ page: PageId; postSlug: string | null }>(() =>
    parseHashRoute()
  );
  const [isCommandOpen, setCommandOpen] = useState(false);
  const [isAdminOpen, setAdminOpen] = useState(false);
  const [serviceRequestTitle, setServiceRequestTitle] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback(
    (message: string, tone: 'default' | 'success' | 'error' = 'default') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  // Sync active design system attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', config.activeTheme);
  }, [config.activeTheme]);

  // Persist config changes to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [config]);

  // Sync browser hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setRouteState(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((page: PageId, opts?: { postSlug?: string }) => {
    const nextHash =
      page === 'home'
        ? '#/'
        : page === 'blog' && opts?.postSlug
          ? `#/blog/${encodeURIComponent(opts.postSlug)}`
          : `#/${page}`;
    window.location.hash = nextHash;
    setRouteState({ page, postSlug: opts?.postSlug ?? null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateConfig = useCallback((updater: (prev: SiteConfig) => SiteConfig) => {
    setConfig((prev) => updater(prev));
  }, []);

  const setTheme = useCallback((theme: DesignSystemId) => {
    setConfig((prev) => ({ ...prev, activeTheme: theme }));
  }, []);

  const addContactMessage = useCallback(
    (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) => {
      const entry: ContactMessage = {
        ...msg,
        id: `msg-${Date.now()}`,
        createdAt: new Date().toISOString(),
        read: false,
      };
      setConfig((prev) => ({ ...prev, messages: [entry, ...prev.messages] }));
    },
    []
  );

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    pushToast('Restored default portfolio configuration.', 'success');
  }, [pushToast]);

  const exportConfigJson = useCallback(() => {
    return JSON.stringify(config, null, 2);
  }, [config]);

  const importConfigJson = useCallback(
    (raw: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(raw) as Partial<SiteConfig>;
        if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
          return { ok: false, error: 'Invalid config file: missing profile section.' };
        }
        setConfig(mergeWithDefaults(parsed));
        pushToast('Imported site configuration successfully.', 'success');
        return { ok: true };
      } catch {
        return { ok: false, error: 'Could not parse JSON. Check the file format.' };
      }
    },
    [pushToast]
  );

  const openAdminPortal = useCallback(() => setAdminOpen(true), []);
  const closeAdminPortal = useCallback(() => setAdminOpen(false), []);
  const openServiceRequest = useCallback((serviceTitle?: string) => {
    setServiceRequestTitle(serviceTitle || 'Custom Cloud Engineering Project');
  }, []);
  const closeServiceRequest = useCallback(() => setServiceRequestTitle(null), []);

  // If the current page was disabled in Admin, gently redirect home
  const effectivePage: PageId = isPageEnabled(config, routeState.page)
    ? routeState.page
    : 'home';

  return (
    <SiteContext.Provider
      value={{
        config,
        currentPage: effectivePage,
        activePostSlug: routeState.postSlug,
        navigate,
        updateConfig,
        setTheme,
        addContactMessage,
        resetConfig,
        importConfigJson,
        exportConfigJson,
        isCommandOpen,
        setCommandOpen,
        isAdminOpen,
        openAdminPortal,
        closeAdminPortal,
        serviceRequestTitle,
        openServiceRequest,
        closeServiceRequest,
        toasts,
        pushToast,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
