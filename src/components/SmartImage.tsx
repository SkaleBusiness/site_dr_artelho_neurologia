import React, { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#102231] via-[#0A1724] to-[#17364F] text-[#C5CFD8] ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_30%,#63B3DF,transparent_60%)]" />
        <div className="relative z-10 px-6 text-center">
          <div className="mx-auto mb-3 h-10 w-10 rounded-full border border-[#63B3DF]/30 bg-[#347DA5]/20 flex items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-[#63B3DF]" />
          </div>
          <p className="text-xs tracking-wide text-[#EAF3F8]/80">
            {fallbackLabel || alt}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
