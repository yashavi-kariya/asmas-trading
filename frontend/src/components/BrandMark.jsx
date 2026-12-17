import React from 'react';

export const BrandMark = ({
  variant = 'navy',
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center select-none shrink-0 ${className}`}>
      <img
        src="/src/assets/images/asmas-logo.png"
        alt="ASMAS — Supplies, Services & Logistics"
        className={`h-11 sm:h-13 w-auto object-contain ${
          variant === 'white' ? 'brightness-0 invert' : ''
        }`}
      />
    </div>
  );
};
