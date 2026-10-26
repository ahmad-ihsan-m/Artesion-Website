'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PHILOSOPHY_ITEMS, PhilosophyItem } from './philosophyData';
import { PhilosophyPartId } from './LogoExplodedView';

interface PhilosophyContentProps {
  activePart: PhilosophyPartId;
  onSelectPart: (part: PhilosophyPartId) => void;
  onHoverPart: (part: PhilosophyPartId) => void;
}

export const PhilosophyContent: React.FC<PhilosophyContentProps> = ({
  activePart,
  onSelectPart,
  onHoverPart,
}) => {
  // If activePart is 'none', show the 'complete' overview by default
  const activeId = activePart === 'none' ? 'complete' : activePart;
  const currentItem =
    PHILOSOPHY_ITEMS.find((item) => item.id === activeId) || PHILOSOPHY_ITEMS[4];

  return (
    <div className="w-full flex flex-col justify-start space-y-5 -mt-1 sm:-mt-2">
      {/* Minimalist Segmented Tabs - Fixed Position */}
      <div
        className="flex flex-wrap gap-1 sm:gap-1.5 p-1 bg-slate-200/80 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 rounded-2xl w-full sm:w-fit shrink-0 shadow-sm"
        onMouseLeave={() => onHoverPart('none')}
      >
        {PHILOSOPHY_ITEMS.map((item: PhilosophyItem) => {
          const isItemActive = activeId === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => onHoverPart(item.id)}
              onClick={() => onSelectPart(item.id)}
              className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-medium transition-all duration-200 flex items-center gap-1.5 sm:gap-2 cursor-pointer ${
                isItemActive
                  ? 'bg-accent text-white font-semibold shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/60 dark:hover:bg-white/5'
              }`}
            >
              <span
                className={`text-[10px] sm:text-xs font-mono font-bold ${
                  isItemActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {item.number}
              </span>
              <span className="font-semibold">{item.tabLabel || item.part}</span>
            </button>
          );
        })}
      </div>

      {/* Clean Dynamic Detail Card Container with Stable Height */}
      <div className="relative min-h-[220px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="p-7 sm:p-8 rounded-3xl bg-slate-50/95 dark:bg-[#0F172A]/80 border border-slate-200/80 dark:border-white/10 backdrop-blur-md space-y-4 shadow-xl"
          >
            {/* Subtle Tag */}
            <div className="text-xs font-mono font-semibold tracking-widest text-accent uppercase">
              {currentItem.number} &bull; {currentItem.badge}
            </div>

            {/* Heading */}
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
                {currentItem.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                {currentItem.subtitle}
              </p>
            </div>

            {/* Description */}
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed pt-2 border-t border-slate-200/80 dark:border-white/5">
              {currentItem.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

