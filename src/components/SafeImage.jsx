import React, { useState } from 'react';
import { Package } from 'lucide-react';

export const SafeImage = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F1F3F4] to-[#E3E9EE] text-[#0F172B] p-4 ${className}`}
      >
        <Package className="w-8 h-8 opacity-60 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-center text-[#0F172B]/80 line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
