import React from 'react';

export function BatikCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 4 H44 C32 4 24 12 24 24 C12 24 4 32 4 44 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeOpacity="0.45"
      />
      <path
        d="M8 8 H30 C22 10 14 18 12 30 V8 Z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <circle cx="14" cy="14" r="2.5" fill="currentColor" fillOpacity="0.55" />
      <path
        d="M4 18 Q18 18 18 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.4"
      />
    </svg>
  );
}

export function GununganDivider({ label = null }) {
  return (
    <div className="flex items-center justify-center gap-4 my-6" aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B18A58]/50 to-[#B18A58]" />
      <div className="flex items-center gap-2 text-[#B18A58]">
        <svg viewBox="0 0 36 24" className="w-8 h-5 fill-current opacity-85">
          <path d="M18 1 L26 11 C28 14 29 18 27 22 H9 C7 18 8 14 10 11 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M18 5 L22 12 L18 19 L14 12 Z" fill="currentColor" fillOpacity="0.35" />
          <circle cx="18" cy="12" r="2" />
        </svg>
        {label && (
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#674634]">
            {label}
          </span>
        )}
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B18A58]/50 to-[#B18A58]" />
    </div>
  );
}

export function ManuscriptFrame({ children, className = '' }) {
  return (
    <div className={`relative manuscript-card-gold rounded-2xl ${className}`}>
      <BatikCorner className="absolute top-2.5 left-2.5 w-8 h-8 text-[#B18A58]" />
      <BatikCorner className="absolute top-2.5 right-2.5 w-8 h-8 text-[#B18A58] rotate-90" />
      <BatikCorner className="absolute bottom-2.5 right-2.5 w-8 h-8 text-[#B18A58] rotate-180" />
      <BatikCorner className="absolute bottom-2.5 left-2.5 w-8 h-8 text-[#B18A58] -rotate-90" />
      {children}
    </div>
  );
}
