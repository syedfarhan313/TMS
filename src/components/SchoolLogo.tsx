import React from 'react';
import schoolLogoImage from '../../image/WhatsApp Image 2026-05-06 at 4.38.46 PM.jpeg';

type SchoolLogoProps = {
  className?: string;
  compact?: boolean;
};

export function SchoolLogo({
  className = '',
  compact = false,
}: SchoolLogoProps) {
  const logoSize = compact ? 'h-14 w-14' : 'h-20 w-20';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`${logoSize} shrink-0 overflow-hidden rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.16)]`}>
        <img 
          src={schoolLogoImage} 
          alt="Tordher Model School Logo" 
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
