'use client';

import React from 'react';
import { motion, MotionValue } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface ScrollIndicatorProps {
  opacity?: MotionValue<number>;
  onClick?: () => void;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({
  opacity,
  onClick,
}) => {
  return (
    <motion.div
      style={{ opacity }}
      className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 select-none group"
      onClick={onClick}
    >
      <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-slate-400 group-hover:text-[#72A0C1] transition-colors">
        Scroll to explore
      </span>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        className="w-8 h-8 rounded-full border border-white/10 group-hover:border-[#72A0C1]/40 flex items-center justify-center text-[#72A0C1] bg-white/[0.03] backdrop-blur-sm transition-colors"
      >
        <ChevronDown size={16} />
      </motion.div>
    </motion.div>
  );
};
