import React, { useState } from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  collapsed?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  collapsed = false,
}) => {
  const [imgError, setImgError] = useState(false);

  const titleColor = variant === 'light' ? 'text-white' : 'text-[#101B35]';
  const mottoColor = variant === 'light' ? 'text-[#35B9E9]' : 'text-[#2855C7]';

  return (
    <div className="flex items-center gap-3 shrink-0 select-none">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-slate-200/70 overflow-hidden">
        {!imgError ? (
          <img
            src="/assets/aistudio/image_2c7b1d9a.png"
            alt="BennettPay Logo"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="font-display text-sm font-bold tracking-tight text-[#101B35]">BP</span>
        )}
      </div>

      {!collapsed && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-display text-[17px] font-bold tracking-tight whitespace-nowrap ${titleColor}`}
          >
            BennettPay
          </span>
          <span
            className={`text-[11px] font-semibold tracking-wide whitespace-nowrap ${mottoColor}`}
          >
            Move with Times
          </span>
        </div>
      )}
    </div>
  );
};
