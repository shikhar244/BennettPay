import React, { useState } from 'react';

interface StudentAvatarProps {
  name: string;
  initials: string;
  className?: string;
  textClassName?: string;
}

export const StudentAvatar: React.FC<StudentAvatarProps> = ({
  name,
  initials,
  className = 'h-10 w-10 rounded-xl',
  textClassName = 'text-xs',
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-[#101B35] flex items-center justify-center ${className}`}
    >
      {!imgError ? (
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.47.19_f78264b5.jpeg"
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <span className={`font-display font-bold text-white ${textClassName}`}>
          {initials}
        </span>
      )}
    </div>
  );
};
