'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PHILOSOPHY_ITEMS, PhilosophyItem } from './philosophyData';

interface PhilosophyProgressProps {
  activeIndex: number;
  onSelectStep?: (index: number) => void;
  progressPercent: number; // 0 to 100
}

export const PhilosophyProgress: React.FC<PhilosophyProgressProps> = ({
  activeIndex,
  onSelectStep,
  progressPercent,
}) => {
  return (
    <div className="w-full">
      {/* Desktop Vertical Progress */}
      <div className="hidden lg:flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs text-[#9CA3AF] mb-1 font-mono uppercase tracking-wider">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#72A0C1] animate-pulse" />
            Assembly Sequence
          </span>
          <span className="text-[#72A0C1] font-semibold">{Math.round(progressPercent)}%</span>
        </div>

        {/* Global Progress Bar */}
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-[#72A0C1] via-[#38BDF8] to-[#9BBFDB]"
            style={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
          />
        </div>

        {/* Steps List */}
        <div className="space-y-2.5">
          {PHILOSOPHY_ITEMS.map((item: PhilosophyItem, index: number) => {
            const isActive = activeIndex === index;
            const isCompleted = activeIndex > index;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectStep?.(index)}
                className={`group w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all duration-300 border ${
                  isActive
                    ? 'bg-[#72A0C1]/15 border-[#72A0C1]/40 shadow-[0_0_20px_rgba(114,160,193,0.15)] text-white'
                    : isCompleted
                    ? 'bg-white/[0.03] border-white/10 text-white/80 hover:bg-white/[0.06]'
                    : 'bg-transparent border-transparent text-white/40 hover:text-white/70 hover:bg-white/[0.02]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-lg text-[11px] font-bold font-mono flex items-center justify-center transition-all ${
                      isActive
                        ? 'bg-[#72A0C1] text-[#0B0E14] shadow-[0_0_12px_rgba(114,160,193,0.6)] scale-105'
                        : isCompleted
                        ? 'bg-white/15 text-white'
                        : 'bg-white/5 text-white/40'
                    }`}
                  >
                    {item.number}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold tracking-wide">
                      {item.title}
                    </span>
                    <span className="text-[10px] text-white/50">{item.part}</span>
                  </div>
                </div>

                <div className="flex items-center">
                  {isActive && (
                    <motion.span
                      layoutId="active-indicator-dot"
                      className="w-1.5 h-1.5 rounded-full bg-[#72A0C1] shadow-[0_0_8px_#72A0C1]"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  {isCompleted && (
                    <span className="text-[10px] text-[#72A0C1] font-mono">✓</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Horizontal Progress Bar & Step Chips */}
      <div className="flex lg:hidden flex-col gap-2.5 w-full">
        <div className="flex items-center justify-between text-[11px] text-white/60 font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#72A0C1] animate-pulse" />
            Exploded View
          </span>
          <span className="text-[#72A0C1] font-bold">{Math.round(progressPercent)}%</span>
        </div>

        {/* Global Progress Track */}
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#72A0C1] to-[#38BDF8] transition-all duration-150"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step dots / mini chips */}
        <div className="grid grid-cols-5 gap-1.5 pt-1">
          {PHILOSOPHY_ITEMS.map((item: PhilosophyItem, index: number) => {
            const isActive = activeIndex === index;
            const isCompleted = activeIndex > index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectStep?.(index)}
                className={`py-1 rounded-md text-[10px] font-mono font-bold text-center transition-all ${
                  isActive
                    ? 'bg-[#72A0C1] text-[#0B0E14] shadow-[0_0_10px_rgba(114,160,193,0.5)]'
                    : isCompleted
                    ? 'bg-white/20 text-white'
                    : 'bg-white/5 text-white/40'
                }`}
              >
                {item.number}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
