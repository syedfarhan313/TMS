import React, { useId } from 'react';

type SchoolLogoProps = {
  className?: string;
  compact?: boolean;
};

export function SchoolLogo({
  className = '',
  compact = false,
}: SchoolLogoProps) {
  const uid = useId();
  const ringPathId = `${uid}-ring`;
  const emblemSize = compact ? 'h-14 w-14' : 'h-20 w-20';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`${emblemSize} shrink-0 overflow-hidden rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.16)]`} aria-hidden="true">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <path id={ringPathId} d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" />
          </defs>
          <circle cx="50" cy="50" r="49" fill="#1c7a43" />
          <circle cx="50" cy="50" r="45" fill="none" stroke="#d6b46d" strokeWidth="1.4" strokeDasharray="5 2.5" />
          <circle cx="50" cy="50" r="34.5" fill="#ffffff" stroke="#d6b46d" strokeWidth="1.2" />
          <circle cx="50" cy="50" r="26" fill="#ffffff" stroke="#ece2b3" strokeWidth="0.8" />
          <path d="M24 16c4-3 8-4 12-4 3 0 5 1 7 3 2 2 5 3 7 3 3 0 5-1 7-3 2-2 4-3 7-3 4 0 8 1 12 4" fill="none" stroke="#d6b46d" strokeWidth="2" strokeLinecap="round" />
          <path d="M76 16c4 1 8 3 10 6" fill="none" stroke="#d6b46d" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 84c4 3 8 4 12 4 3 0 5-1 7-3 2-2 5-3 7-3 3 0 5 1 7 3 2 2 4 3 7 3 4 0 8-1 12-4" fill="none" stroke="#d6b46d" strokeWidth="2" strokeLinecap="round" />
          <path d="M73 29c7 3 12 8 14 15" fill="none" stroke="#d6b46d" strokeWidth="2" strokeLinecap="round" />
          <path d="M53 58h-6l-8-17 8-7h10l8 7-8 17z" fill="#d43a2f" stroke="#b11f19" strokeWidth="1" />
          <path d="M50 31c-2 4-4 7-4 11v15" stroke="#b11f19" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M50 31c2 4 4 7 4 11v15" stroke="#b11f19" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M38 35h24" stroke="#d6b46d" strokeWidth="1.8" />
          <rect x="31" y="39" width="38" height="6" rx="1.2" fill="#2d2267" />
          <text
            x="50"
            y="43.6"
            textAnchor="middle"
            fontSize="3.2"
            fontWeight="700"
            fill="#ffffff"
            fontFamily="Arial, sans-serif"
          >
            ENTER TO LEARN
          </text>
          <rect x="31" y="69" width="38" height="6" rx="1.2" fill="#2d2267" />
          <text
            x="50"
            y="74.6"
            textAnchor="middle"
            fontSize="3.2"
            fontWeight="700"
            fill="#ffffff"
            fontFamily="Arial, sans-serif"
          >
            LEAVE TO SERVE
          </text>
          <path d="M21 52a29 29 0 0 1 58 0" fill="none" />
          <path d="M21 52a29 29 0 0 0 58 0" fill="none" />
          <text fill="#d6b46d" fontSize="4.4" fontWeight="700" letterSpacing="0.45" fontFamily="Arial, sans-serif">
            <textPath href={`#${ringPathId}`} startOffset="10%">
              TORDHER MODEL HIGH SCHOOL
            </textPath>
          </text>
          <text fill="#d6b46d" fontSize="4.1" fontWeight="700" letterSpacing="0.35" fontFamily="Arial, sans-serif">
            <textPath href={`#${ringPathId}`} startOffset="72%">
              TORDHER (SWABI)
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}
