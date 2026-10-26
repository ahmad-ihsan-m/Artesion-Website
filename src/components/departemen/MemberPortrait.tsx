'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Member } from '@/data/departments';
import TiltCard from './TiltCard';

interface MemberPortraitProps {
  member: Member;
  className?: string;
  priority?: boolean;
  isHovered?: boolean;
  isDimmed?: boolean;
  onHover?: () => void;
  onLeave?: () => void;
}

export default function MemberPortrait({
  member,
  className = '',
  priority = false,
  isHovered = false,
  isDimmed = false,
  onHover,
  onLeave,
}: MemberPortraitProps) {
  const [isTouchActive, setIsTouchActive] = useState(false);

  const active = isHovered || isTouchActive;

  return (
    <div
      className={`group w-full cursor-pointer select-none transition-all duration-500 ease-out ${
        isDimmed
          ? 'blur-[2.5px] opacity-35 brightness-75 scale-[0.97] pointer-events-auto'
          : active
          ? 'z-30 scale-[1.04] brightness-105'
          : 'z-10 blur-0 opacity-100 scale-100'
      } ${className}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={() => setIsTouchActive(!isTouchActive)}
    >
      <TiltCard
        maxTilt={12}
        scale={1.04}
        glare={true}
        className={`w-full rounded-2xl overflow-hidden transition-all duration-500 ${
          active
            ? 'shadow-[0_20px_50px_rgba(0,0,0,0.95),0_0_35px_rgba(114,160,193,0.4)] border border-[#72A0C1] ring-2 ring-[#72A0C1]/50'
            : 'shadow-xl shadow-black/50 border border-white/10'
        }`}
      >
        {/* Portrait Container */}
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-white/[0.03]">
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 300px"
            style={member.imagePosition ? { objectPosition: member.imagePosition } : undefined}
            className={`object-cover ${member.imagePosition ? '' : 'object-center'} transition-transform duration-700 ease-out ${
              active ? 'scale-110' : 'scale-100 group-hover:scale-105'
            }`}
            priority={priority}
          />

          {/* 3D Depth Hover Gradient Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5 z-10 ${
              active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
          >
            {/* Animated Member Info (NAME & JOB TITLE matching reference layout) */}
            <div
              className={`text-center transform transition-all duration-300 ease-out ${
                active
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
              }`}
            >
              <h3 className="font-heading font-extrabold text-white text-sm sm:text-base tracking-wider uppercase leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                {member.name}
              </h3>
              <p className="text-xs text-[#9BBFDB] font-bold tracking-wider uppercase mt-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                {member.position}
              </p>
            </div>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}
