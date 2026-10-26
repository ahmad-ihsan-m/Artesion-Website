'use client';

import React from 'react';

export type NodeVariant = 'leader' | 'executive' | 'division-lead' | 'staff';

interface OrganizationNodeProps {
  role: string;
  name: string;
  variant?: NodeVariant;
  className?: string;
  onClick?: () => void;
}

export const OrganizationNode: React.FC<OrganizationNodeProps> = ({
  role,
  name,
  variant = 'staff',
  className = '',
  onClick,
}) => {
  // Crisp Glacier White cards with maximum contrast against dark canvas
  const variantContainerStyles = {
    leader:
      'w-[220px] sm:w-[260px] px-5 py-4 rounded-2xl bg-white border-2 border-[#72A0C1] shadow-[0_12px_30px_rgba(0,0,0,0.6),0_0_20px_rgba(114,160,193,0.35)] hover:border-[#38BDF8] hover:shadow-[0_12px_35px_rgba(56,189,248,0.45)]',
    executive:
      'w-[175px] sm:w-[195px] px-3.5 py-3 rounded-xl bg-white border-[1.5px] border-sky-400 shadow-[0_8px_20px_rgba(0,0,0,0.4)] hover:border-sky-500 hover:shadow-[0_8px_24px_rgba(56,189,248,0.3)]',
    'division-lead':
      'w-full min-w-[155px] px-3 py-3 rounded-xl bg-white border-[1.5px] border-sky-500 shadow-[0_8px_20px_rgba(0,0,0,0.4)] hover:border-[#38BDF8] hover:shadow-[0_8px_24px_rgba(56,189,248,0.3)]',
    staff:
      'w-full min-w-[155px] px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-300 shadow-[0_4px_12px_rgba(0,0,0,0.25)] hover:bg-white hover:border-sky-400 hover:shadow-[0_4px_16px_rgba(56,189,248,0.2)]',
  };

  const roleBadgeStyles = {
    leader: 'text-[11px] sm:text-xs font-bold text-[#0369A1] tracking-wider uppercase bg-sky-100/90 px-3 py-0.5 rounded-full border border-sky-200 mb-1',
    executive: 'text-[10.5px] sm:text-[11px] font-bold text-[#0284C7] tracking-wide',
    'division-lead': 'text-[10px] sm:text-[11px] font-bold text-[#0369A1] uppercase tracking-tight bg-sky-100/80 px-2 py-0.5 rounded border border-sky-200 mb-1',
    staff: 'text-[9.5px] sm:text-[10px] font-semibold text-slate-600 uppercase tracking-wide',
  };

  const nameTextStyles = {
    leader: 'text-sm sm:text-base font-extrabold text-[#0B132B] tracking-tight',
    executive: 'text-xs sm:text-sm font-bold text-[#0F172A] mt-0.5 leading-snug',
    'division-lead': 'text-xs sm:text-sm font-bold text-[#0F172A] leading-snug',
    staff: 'text-xs font-medium text-[#1E293B] mt-0.5 leading-snug',
  };

  return (
    <div
      onClick={onClick}
      className={`
        text-center transition-all duration-200 select-none
        flex flex-col items-center justify-center
        hover:-translate-y-0.5 cursor-default group
        ${variantContainerStyles[variant]}
        ${className}
      `}
    >
      <span className={roleBadgeStyles[variant]}>{role}</span>
      <span className={nameTextStyles[variant]}>{name}</span>
    </div>
  );
};
