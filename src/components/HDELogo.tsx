import React from 'react';

interface HDELogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const HDELogo: React.FC<HDELogoProps> = ({
  className = '',
  size = 34,
  showText = true,
}) => {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      <div
        className="relative flex items-center justify-center flex-shrink-0"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden={showText ? true : undefined}
          role={showText ? undefined : 'img'}
          aria-label={showText ? undefined : 'HDE Software Solutions'}
          className="w-full h-full"
        >
          <rect x="6" y="6" width="88" height="88" rx="22" fill="#1a73e8" />
          <path
            d="M36 30 L24 50 L36 70"
            stroke="#ffffff"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M64 30 L76 50 L64 70"
            stroke="#ffffff"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M30 50 H70"
            stroke="#ffffff"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <circle cx="50" cy="50" r="6" fill="#aecbfa" />
        </svg>
      </div>

      {showText && (
        <span className="flex items-baseline gap-1.5 text-left leading-none">
          <span className="font-display font-bold text-lg tracking-[-0.02em] text-ink">
            HDE
          </span>
          <span className="font-sans font-normal text-sm sm:text-base text-muted">
            Solutions
          </span>
        </span>
      )}
    </div>
  );
};
