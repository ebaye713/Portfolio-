import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 36, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brand-gold" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="brand-surface" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
      </defs>

      {/* Chamfered architectural frame */}
      <path
        d="M14 4H50L60 14V50L50 60H14L4 50V14L14 4Z"
        fill="url(#brand-surface)"
        stroke="url(#brand-gold)"
        strokeWidth="2.5"
      />

      {/* Inner subtle circuit trace */}
      <path
        d="M16 9H48L55 16V48L48 55H16L9 48V16L16 9Z"
        stroke="#FBBF24"
        strokeOpacity="0.18"
        strokeWidth="1"
      />

      {/* Stylized geometric "E" monogram */}
      <path
        d="M20 19H43M20 19V45M20 32H36M20 45H43"
        stroke="url(#brand-gold)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Precision code bracket / forward chevron */}
      <path
        d="M41 24L47 32L41 40"
        stroke="#F8FAFC"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Hardware / robotics node */}
      <circle cx="44" cy="19" r="3" fill="#FBBF24" />
    </svg>
  );
};
