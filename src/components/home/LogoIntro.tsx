'use client';

import React from 'react';
import Image from 'next/image';
import { motion, MotionValue } from 'framer-motion';

interface LogoIntroProps {
  isReducedMotion?: boolean;
  logoParallaxX?: MotionValue<number>;
  logoParallaxY?: MotionValue<number>;
}

export const LogoIntro: React.FC<LogoIntroProps> = ({
  isReducedMotion = false,
  logoParallaxX,
  logoParallaxY,
}) => {
  const transitionEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  if (isReducedMotion) {
    return (
      <div className="flex items-center justify-center gap-3.5 sm:gap-8 lg:gap-12 my-4 sm:my-6 select-none max-w-full">
        {/* Left: Logo Artesion */}
        <div className="relative w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 shrink-0">
          <Image
            src="/logo/artesion.png"
            alt="Logo Artesion"
            fill
            sizes="(max-width: 640px) 96px, (max-width: 1024px) 144px, 176px"
            className="object-contain"
            priority
          />
        </div>

        {/* Center: Vertical Divider Line */}
        <div className="w-[1.5px] sm:w-[2px] h-16 sm:h-24 lg:h-32 bg-gradient-to-b from-transparent via-slate-300 dark:via-white/40 to-transparent shrink-0" />

        {/* Right: Logo Kabinet Sora */}
        <div className="relative w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 shrink-0">
          <Image
            src="/sora_pake_nama.png"
            alt="Logo Kabinet Sora"
            fill
            sizes="(max-width: 640px) 96px, (max-width: 1024px) 144px, 176px"
            className="object-contain"
            priority
          />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      style={{
        x: logoParallaxX,
        y: logoParallaxY,
      }}
      className="relative flex items-center justify-center gap-3.5 sm:gap-8 lg:gap-12 my-4 sm:my-8 select-none max-w-full"
    >
      {/* Ambient Center Glow - subtle dark mode only */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.25, scale: 1 }}
        transition={{ duration: 1.5, ease: transitionEase }}
        className="hidden dark:block absolute w-80 sm:w-[480px] h-36 sm:h-48 bg-gradient-radial from-accent/20 via-[#38BDF8]/10 to-transparent blur-[50px] rounded-full pointer-events-none"
      />

      {/* 1. LEFT: LOGO ARTESION (Slides in from Left) */}
      <motion.div
        initial={{ opacity: 0, x: -30, filter: 'blur(8px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.1, delay: 0.2, ease: transitionEase }}
        className="relative group shrink-0"
      >
        <div className="relative w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <Image
            src="/logo/artesion.png"
            alt="Logo Artesion"
            fill
            sizes="(max-width: 640px) 96px, (max-width: 1024px) 144px, 176px"
            className="object-contain"
            priority
          />
        </div>
      </motion.div>

      {/* 2. CENTER: VERTICAL DIVIDER LINE (Scales vertically) */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.6, ease: transitionEase }}
        className="w-[1.5px] sm:w-[2px] h-16 sm:h-24 lg:h-32 bg-gradient-to-b from-transparent via-accent/60 to-transparent shadow-xs origin-center shrink-0"
      />

      {/* 3. RIGHT: LOGO KABINET SORA (Slides in from Right) */}
      <motion.div
        initial={{ opacity: 0, x: 30, filter: 'blur(8px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.1, delay: 0.4, ease: transitionEase }}
        className="relative group shrink-0"
      >
        <div className="relative w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <Image
            src="/sora_pake_nama.png"
            alt="Logo Kabinet Sora"
            fill
            sizes="(max-width: 640px) 96px, (max-width: 1024px) 144px, 176px"
            className="object-contain"
            priority
          />
        </div>
      </motion.div>
    </motion.div>
  );
};
