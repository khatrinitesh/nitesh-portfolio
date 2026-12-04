import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  ariaHidden?: boolean;
  fallbackText?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  ariaHidden = false,
  fallbackText,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-hidden={ariaHidden}
        className={`flex items-center justify-center bg-gradient-to-br from-violet-950/80 via-[#141628] to-slate-900 text-center text-xs font-semibold text-violet-200 ${className}`}
      >
        <span className="px-2 truncate">
          {fallbackText || alt || 'Preview'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={ariaHidden ? '' : alt}
      aria-hidden={ariaHidden || undefined}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
