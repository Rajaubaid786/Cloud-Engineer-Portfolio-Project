import { useState } from 'react';
import { Server } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ResilientImage({ src, alt, title, className = '' }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center ${className}`}
        style={{
          background:
            'linear-gradient(135deg, var(--surface-subtle) 0%, var(--surface) 100%)',
          color: 'var(--ink-secondary)',
        }}
        role="img"
        aria-label={alt}
      >
        <Server className="w-8 h-8 mb-3 opacity-60" style={{ color: 'var(--accent)' }} />
        <p className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
          {title || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
