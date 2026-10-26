'use client';

import { useState } from 'react';
import Image from 'next/image';
import { DepartmentData } from '@/data/departments';
import MemberPortrait from './MemberPortrait';
import TiltCard from './TiltCard';

interface DepartmentHeroProps {
  department: DepartmentData;
}

export default function DepartmentHero({ department }: DepartmentHeroProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const [leftMember, rightMember] = department.featuredMembers;

  // Remaining members in this department
  const featuredNames = new Set(department.featuredMembers.map((m) => m.name));
  const otherMembers = department.allMembers?.filter((m) => !featuredNames.has(m.name)) || [];

  const isAnyHovered = hoveredId !== null;
  const isGroupHovered = hoveredId === 'group-photo';

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* 1. Main 3-Column Photo Composition with 3D Depth Spotlight */}
      <div className="grid grid-cols-2 md:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center">
        {/* Left Portrait Member (Kadept / Ketua) */}
        <div className="col-span-1 md:col-span-3 order-2 md:order-1 flex justify-center">
          {leftMember && (
            <MemberPortrait
              member={leftMember}
              className="max-w-[240px] md:max-w-none"
              priority
              isHovered={hoveredId === leftMember.name}
              isDimmed={isAnyHovered && hoveredId !== leftMember.name}
              onHover={() => setHoveredId(leftMember.name)}
              onLeave={() => setHoveredId(null)}
            />
          )}
        </div>

        {/* Center Dominant Group Photo with 3D Depth */}
        <div
          className={`col-span-2 md:col-span-6 order-1 md:order-2 transition-all duration-500 ease-out ${
            isAnyHovered && !isGroupHovered
              ? 'blur-[2.5px] opacity-35 brightness-75 scale-[0.97]'
              : isGroupHovered
              ? 'z-30 scale-[1.03] brightness-105'
              : 'z-10 blur-0 opacity-100 scale-100'
          }`}
          onMouseEnter={() => setHoveredId('group-photo')}
          onMouseLeave={() => setHoveredId(null)}
        >
          <TiltCard
            maxTilt={6}
            scale={1.02}
            glare={true}
            className={`w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-white/[0.03] transition-all duration-500 ${
              isGroupHovered
                ? 'shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_40px_rgba(114,160,193,0.35)] border border-[#72A0C1] ring-2 ring-[#72A0C1]/50'
                : 'shadow-2xl shadow-black/70 border border-white/10'
            }`}
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden">
              <Image
                src={department.groupPhoto}
                alt={`Foto Departemen ${department.name}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                priority
              />

              {/* Ambient Glow Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          </TiltCard>
        </div>

        {/* Right Portrait Member (Sekben / Wakil) */}
        <div className="col-span-1 md:col-span-3 order-3 md:order-3 flex justify-center">
          {rightMember && (
            <MemberPortrait
              member={rightMember}
              className="max-w-[240px] md:max-w-none"
              priority
              isHovered={hoveredId === rightMember.name}
              isDimmed={isAnyHovered && hoveredId !== rightMember.name}
              onHover={() => setHoveredId(rightMember.name)}
              onLeave={() => setHoveredId(null)}
            />
          )}
        </div>
      </div>

      {/* 2. All Remaining Members in Centered Row */}
      {otherMembers.length > 0 && (
        <div className="mt-8 sm:mt-12 max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center items-start gap-4 sm:gap-6">
            {otherMembers.map((member, idx) => (
              <div
                key={idx}
                className="w-[calc(50%-8px)] sm:w-[calc(33.333%-16px)] md:w-[calc(25%-18px)] max-w-[240px] flex justify-center"
              >
                <MemberPortrait
                  member={member}
                  isHovered={hoveredId === member.name}
                  isDimmed={isAnyHovered && hoveredId !== member.name}
                  onHover={() => setHoveredId(member.name)}
                  onLeave={() => setHoveredId(null)}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
