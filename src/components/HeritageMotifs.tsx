import React from 'react';

export const BrandCrest: React.FC<{ className?: string }> = ({
  className = 'h-11 w-11',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="14" fill="#6E0D15" />
    <rect
      x="3.5"
      y="3.5"
      width="57"
      height="57"
      rx="11"
      stroke="#D4AF37"
      strokeWidth="1.5"
      strokeOpacity="0.85"
    />
    {/* Subtle temple arch frame */}
    <path
      d="M14 50V27C14 21 20 15 32 10C44 15 50 21 50 27V50"
      stroke="#D4AF37"
      strokeWidth="1.2"
      strokeOpacity="0.45"
    />
    {/* Flame */}
    <path
      d="M32 15C32 15 27.5 21.5 27.5 25.5C27.5 28 29.5 30 32 30C34.5 30 36.5 28 36.5 25.5C36.5 21.5 32 15 32 15Z"
      fill="#D4AF37"
    />
    <path
      d="M32 19.5C32 19.5 29.8 22.8 29.8 25C29.8 26.2 30.8 27.2 32 27.2C33.2 27.2 34.2 26.2 34.2 25C34.2 22.8 32 19.5 32 19.5Z"
      fill="#FDF8EE"
    />
    {/* Brass Deepam Bowl */}
    <path
      d="M18 33.5C20.5 40.5 25.5 43.5 32 43.5C38.5 43.5 43.5 40.5 46 33.5H18Z"
      fill="#D4AF37"
    />
    <path d="M27 43.5H37L38.5 48H25.5L27 43.5Z" fill="#C59B27" />
    <rect x="21.5" y="48" width="21" height="2.8" rx="1.4" fill="#D4AF37" />
  </svg>
);

export const DeepamIcon: React.FC<{ className?: string }> = ({
  className = 'h-6 w-6',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 4C16 4 12.5 9 12.5 12.2C12.5 14.1 14.1 15.7 16 15.7C17.9 15.7 19.5 14.1 19.5 12.2C19.5 9 16 4 16 4Z"
      fill="#D4AF37"
    />
    <path
      d="M6 18C7.8 23.2 11.4 25.5 16 25.5C20.6 25.5 24.2 23.2 26 18H6Z"
      fill="#6E0D15"
    />
    <path d="M12.5 25.5H19.5L20.5 28.5H11.5L12.5 25.5Z" fill="#C59B27" />
  </svg>
);

export const GopuramDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`flex items-center justify-center gap-3 select-none ${className}`}
    aria-hidden="true"
  >
    <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
    <svg
      viewBox="0 0 48 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-12 text-[#D4AF37]"
    >
      <circle cx="8" cy="10" r="2" fill="currentColor" fillOpacity="0.65" />
      <path
        d="M24 2L28 7H20L24 2Z"
        fill="#6E0D15"
        stroke="#D4AF37"
        strokeWidth="1"
      />
      <path
        d="M16 13C19 9 29 9 32 13C29 17 19 17 16 13Z"
        stroke="#D4AF37"
        strokeWidth="1.2"
        fill="#FDF8EE"
      />
      <circle cx="24" cy="13" r="2" fill="#6E0D15" />
      <circle cx="40" cy="10" r="2" fill="currentColor" fillOpacity="0.65" />
    </svg>
    <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
  </div>
);

export const MarigoldRosette: React.FC<{ className?: string }> = ({
  className = 'h-5 w-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" fill="#D4AF37" fillOpacity="0.22" />
    <path
      d="M12 3L14 8.5L19.5 6.5L15.5 11L21 12L15.5 13L19.5 17.5L14 15.5L12 21L10 15.5L4.5 17.5L8.5 13L3 12L8.5 11L4.5 6.5L10 8.5L12 3Z"
      fill="#D4AF37"
    />
    <circle cx="12" cy="12" r="2.5" fill="#6E0D15" />
  </svg>
);
