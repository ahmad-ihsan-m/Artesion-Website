'use client';

import React from 'react';

interface VerticalLineProps {
  height?: string;
  withArrow?: boolean;
  withHub?: boolean;
  className?: string;
}

export const VerticalLine: React.FC<VerticalLineProps> = ({
  height = 'h-8',
  withArrow = false,
  withHub = false,
  className = '',
}) => {
  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      <div className={`w-[2px] bg-[#38BDF8] shadow-[0_0_10px_#38BDF8] ${height}`} />
      {withHub && (
        <div className="w-3.5 h-3.5 rounded-full bg-[#0284C7] ring-4 ring-[#38BDF8]/40 shadow-[0_0_12px_#38BDF8] my-[-2px] z-10" />
      )}
      {withArrow && (
        <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7px] border-t-[#38BDF8] my-[-1px] z-10" />
      )}
    </div>
  );
};

export const HubDot: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`w-3.5 h-3.5 rounded-full bg-[#0284C7] ring-4 ring-[#38BDF8]/40 shadow-[0_0_12px_#38BDF8] z-10 ${className}`}
    />
  );
};

export const ArrowDown: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7px] border-t-[#38BDF8] ${className}`}
    />
  );
};
