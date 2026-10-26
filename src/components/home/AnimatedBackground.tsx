'use client';

import React from 'react';
import { motion, MotionValue } from 'framer-motion';

interface AnimatedBackgroundProps {
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  mouseX,
  mouseY,
}) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* Deep Cyber Grid Pattern */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />

      {/* Radial Gradient Base */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/15 via-transparent to-background pointer-events-none" />

      {/* Primary Cyan Ambient Glow (with mouse parallax) */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
        }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[900px] h-[450px] sm:h-[600px] rounded-full bg-gradient-to-br from-accent/20 via-[#38BDF8]/10 to-transparent blur-[140px] pointer-events-none"
      />

      {/* Secondary Deep Blue / Indigo Glow */}
      <motion.div
        className="absolute bottom-10 right-1/4 w-[500px] h-[400px] rounded-full bg-[#1E293B]/40 blur-[130px] pointer-events-none"
      />

      {/* Extremely Subtle Cyber Star Dust / Light Dots */}
      <div className="absolute top-[20%] left-[15%] w-1.5 h-1.5 rounded-full bg-[#72A0C1]/40 blur-[0.5px] animate-pulse-slow" />
      <div className="absolute top-[35%] right-[20%] w-1 h-1 rounded-full bg-[#38BDF8]/40 blur-[0.5px] animate-pulse" />
      <div className="absolute bottom-[30%] left-[25%] w-1 h-1 rounded-full bg-white/30 blur-[0.5px] animate-pulse-slow" />
      <div className="absolute bottom-[25%] right-[15%] w-1.5 h-1.5 rounded-full bg-[#72A0C1]/30 blur-[0.5px] animate-pulse" />
    </div>
  );
};
