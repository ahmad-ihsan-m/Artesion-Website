'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';
import { PHILOSOPHY_ITEMS, PhilosophyItem } from './philosophyData';
import { Brain, Cpu, Layers, Key, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface HorizontalPhilosophyCardsProps {
  smoothProgress: MotionValue<number>;
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

const itemIcons = {
  brain: Brain,
  circuit: Cpu,
  letters: Layers,
  keyhole: Key,
  complete: Sparkles,
};

export const HorizontalPhilosophyCards: React.FC<HorizontalPhilosophyCardsProps> = ({
  smoothProgress,
  activeIndex,
  onSelectIndex,
}) => {
  // Translate the horizontal strip from 0% to -80% as progress goes from 0 to 1
  // Total 5 cards: each card takes ~20% of progress
  const trackX = useTransform(
    smoothProgress,
    [0, 0.22, 0.45, 0.68, 0.9],
    ['0%', '-20%', '-40%', '-60%', '-80%']
  );

  return (
    <div className="relative w-full overflow-hidden py-4">
      {/* Horizontal Sliding Track */}
      <motion.div
        className="flex items-stretch gap-5 w-max"
        style={{ x: trackX }}
      >
        {PHILOSOPHY_ITEMS.map((item: PhilosophyItem, index: number) => {
          const isActive = activeIndex === index;
          const IconComponent = itemIcons[item.id] || Sparkles;

          return (
            <motion.div
              key={item.id}
              onClick={() => onSelectIndex(index)}
              className={`cursor-pointer w-[320px] sm:w-[380px] lg:w-[420px] rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 border ${
                isActive
                  ? 'bg-[#0F172A]/95 border-[#72A0C1]/50 shadow-[0_0_35px_rgba(114,160,193,0.25)] scale-100 opacity-100'
                  : 'bg-[#111827]/40 border-white/5 shadow-none scale-95 opacity-40 hover:opacity-75'
              }`}
            >
              {/* Card Header */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase border transition-colors ${
                      isActive
                        ? 'bg-[#72A0C1]/20 text-[#72A0C1] border-[#72A0C1]/40'
                        : 'bg-white/5 text-white/50 border-white/10'
                    }`}
                  >
                    <IconComponent size={13} className={isActive ? 'animate-pulse' : ''} />
                    {item.number} &bull; {item.badge}
                  </span>

                  <span className="text-[11px] font-mono text-white/40">
                    {item.part}
                  </span>
                </div>

                <div>
                  <h3
                    className={`font-heading font-black text-2xl sm:text-3xl tracking-tight transition-colors ${
                      isActive ? 'text-white' : 'text-white/60'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#72A0C1] font-medium mt-1">
                    {item.subtitle}
                  </p>
                </div>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full transition-all ${
                      isActive ? 'shadow-[0_0_8px_currentColor] scale-125' : ''
                    }`}
                    style={{ backgroundColor: item.accentColor, color: item.accentColor }}
                  />
                  <span className="font-mono text-[11px] text-slate-300">
                    {item.id === 'complete' ? 'Harmonisasi Sempurna' : `Fase ${item.number} / 05`}
                  </span>
                </div>

                {isActive ? (
                  item.id === 'complete' ? (
                    <span className="flex items-center gap-1 text-[#72A0C1] font-bold text-[11px]">
                      <CheckCircle2 size={13} /> Selesai
                    </span>
                  ) : (
                    <span className="text-[#72A0C1] font-mono text-[11px] flex items-center gap-1">
                      Active <ArrowRight size={11} />
                    </span>
                  )
                ) : (
                  <span className="text-white/30 text-[10px] font-mono">Klik untuk pilih</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
