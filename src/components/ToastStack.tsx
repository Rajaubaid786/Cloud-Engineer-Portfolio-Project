import { useSite } from '../context/SiteContext';

export function ToastStack() {
  const { toasts } = useSite();

  if (toasts.length === 0) return null;

  return (
    <div
      className="no-print fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-sm"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="px-4 py-3 text-xs font-medium shadow-lg"
          style={{
            backgroundColor: 'var(--surface)',
            color: 'var(--ink-primary)',
            border:
              t.tone === 'error'
                ? '1px solid var(--danger)'
                : t.tone === 'success'
                  ? '1px solid var(--accent)'
                  : '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-control)',
          }}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
