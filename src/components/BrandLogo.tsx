import React from 'react';

interface BrandLogoProps {
  variant?: 'sm' | 'md' | 'lg';
  className?: string;
}

const VARIANT_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-7 w-auto',
  md: 'h-9 w-auto',
  lg: 'h-9 sm:h-11 w-auto',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'md', className = '' }) => {
  return (
    <img
      src="/assets/aistudio/Mylogo_42becd32.png"
      alt="Ebastech logo"
      loading="eager"
      decoding="async"
      referrerPolicy="no-referrer"
      className={`${VARIANT_CLASSES[variant]} object-contain select-none brightness-125 contrast-110 drop-shadow-[0_0_10px_rgba(248,250,252,0.28)] ${className}`}
    />
  );
};
