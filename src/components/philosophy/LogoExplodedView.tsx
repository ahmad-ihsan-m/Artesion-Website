'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export type PhilosophyPartId = 'brain' | 'circuit' | 'letters' | 'keyhole' | 'complete' | 'none';

interface LogoExplodedViewProps {
  activePart: PhilosophyPartId;
  onHoverPart: (part: PhilosophyPartId) => void;
  onClickPart: (part: PhilosophyPartId) => void;
}

export const LogoExplodedView: React.FC<LogoExplodedViewProps> = ({
  activePart,
  onHoverPart,
  onClickPart,
}) => {
  const isBrainActive = activePart === 'brain';
  const isCircuitActive = activePart === 'circuit';
  const isLettersActive = activePart === 'letters';
  const isKeyholeActive = activePart === 'keyhole';
  const isDefault = activePart === 'none' || activePart === 'complete';

  return (
    <div
      className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] aspect-square mx-auto flex items-center justify-center select-none"
      style={{ perspective: 1200 }}
      onMouseLeave={() => onHoverPart('none')}
    >
      {/* Luminous Glow for contrast */}
      <div className="absolute inset-[-10%] rounded-full bg-gradient-radial from-accent/20 via-accent/5 to-transparent blur-[50px] pointer-events-none" />

      {/* Clean Minimalist Stage Disc - Enlarged to comfortably fit all exploded parts */}
      <div className="absolute w-[104%] h-[104%] rounded-full bg-gradient-to-b from-[#0F172A] via-[#0B1120] to-[#070A14] border-2 border-slate-700/60 dark:border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-none flex items-center justify-center">
        <div className="w-[90%] h-[90%] rounded-full border border-white/[0.06]" />
      </div>

      {/* 3D Interactive Canvas with generous inner padding */}
      <motion.div
        className="relative w-[76%] h-[76%] flex items-center justify-center z-10"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* ========================================================
            LAYER 1: OTAK KIRI (Left Brain)
            Inverted to crisp glowing white/cyan for 100% contrast
            ======================================================== */}
        <motion.div
          onClick={() => onClickPart('brain')}
          onMouseEnter={() => onHoverPart('brain')}
          className="absolute left-0 top-0 w-[45.4%] h-full flex items-center justify-end cursor-pointer group"
          animate={{
            x: isBrainActive ? -14 : 0,
            y: isBrainActive ? -10 : 0,
            scale: isBrainActive ? 1.06 : isDefault ? 1 : 0.94,
            rotateY: isBrainActive ? -12 : 0,
            rotateZ: isBrainActive ? -3 : 0,
            opacity: isBrainActive || isDefault ? 1 : 0.35,
            zIndex: isBrainActive ? 35 : 10,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          style={{ transformOrigin: 'right center' }}
        >
          <div
            className={`relative w-full h-full transition-all duration-300 ${isBrainActive
              ? '[filter:brightness(0)_invert(1)_drop-shadow(0_0_20px_#72A0C1)_drop-shadow(0_0_35px_rgba(114,160,193,0.8))]'
              : '[filter:brightness(0)_invert(0.92)_drop-shadow(0_0_12px_rgba(114,160,193,0.5))] group-hover:[filter:brightness(0)_invert(1)_drop-shadow(0_0_18px_#72A0C1)]'
              }`}
          >
            <Image
              src="/otakkiri.png"
              alt="Otak Kiri - Human Intelligence"
              fill
              sizes="(max-width: 768px) 160px, 220px"
              className="object-contain object-right pointer-events-none"
              priority
            />
          </div>
        </motion.div>

        {/* ========================================================
            LAYER 2: RANGKAIAN KANAN (Right Circuit)
            Inverted to crisp glowing electric cyan for 100% contrast
            ======================================================== */}
        <motion.div
          onClick={() => onClickPart('circuit')}
          onMouseEnter={() => onHoverPart('circuit')}
          className="absolute right-0 top-0 w-[54.6%] h-full flex items-center justify-start cursor-pointer group"
          animate={{
            x: isCircuitActive ? 14 : 0,
            y: isCircuitActive ? -10 : 0,
            scale: isCircuitActive ? 1.06 : isDefault ? 1 : 0.94,
            rotateY: isCircuitActive ? 12 : 0,
            rotateZ: isCircuitActive ? 3 : 0,
            opacity: isCircuitActive || isDefault ? 1 : 0.35,
            zIndex: isCircuitActive ? 35 : 10,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          style={{ transformOrigin: 'left center' }}
        >
          <div
            className={`relative w-full h-full transition-all duration-300 ${isCircuitActive
              ? '[filter:brightness(0)_invert(1)_drop-shadow(0_0_20px_#38BDF8)_drop-shadow(0_0_40px_rgba(56,189,248,0.8))]'
              : '[filter:brightness(0)_invert(0.92)_drop-shadow(0_0_12px_rgba(56,189,248,0.5))] group-hover:[filter:brightness(0)_invert(1)_drop-shadow(0_0_18px_#38BDF8)]'
              }`}
          >
            <Image
              src="/rangkaiankanan.png"
              alt="Rangkaian Kanan - Technology & Computation"
              fill
              sizes="(max-width: 768px) 180px, 250px"
              className="object-contain object-left pointer-events-none"
              priority
            />
          </div>
        </motion.div>

        {/* ========================================================
            LAYER 3: HURUF A + I (Human x Technology Puzzle)
            Inverted to crisp white with indigo/cyan halo
            ======================================================== */}
        <motion.div
          onClick={() => onClickPart('letters')}
          onMouseEnter={() => onHoverPart('letters')}
          className="absolute left-1/2 top-1/2 -translate-x-[50%] -translate-y-[49%] w-[26.2%] h-[31%] flex items-center justify-center cursor-pointer group"
          animate={{
            x: 0,
            y: isLettersActive ? 10 : 0,
            scale: isLettersActive ? 1.15 : isDefault ? 1 : 0.94,
            rotateX: isLettersActive ? 15 : 0,
            opacity: isLettersActive || isDefault ? 1 : 0.35,
            zIndex: isLettersActive ? 40 : 20,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        >
          <div
            className={`relative w-full h-full transition-all duration-300 ${isLettersActive
              ? '[filter:brightness(0)_invert(1)_drop-shadow(0_0_22px_#818CF8)_drop-shadow(0_0_35px_rgba(255,255,255,0.6))]'
              : '[filter:brightness(0)_invert(0.95)_drop-shadow(0_0_12px_rgba(255,255,255,0.5))] group-hover:[filter:brightness(0)_invert(1)_drop-shadow(0_0_18px_#818CF8)]'
              }`}
          >
            <Image
              src="/huruf_AI.png"
              alt="Huruf A dan I - Sinergi Manusia dan Teknologi"
              fill
              sizes="(max-width: 768px) 90px, 130px"
              className="object-contain pointer-events-none"
              priority
            />
          </div>
        </motion.div>

        {/* ========================================================
            LAYER 4: KEYHOLE (The Key to Innovation)
            Positioned right in the circular notch of letter A
            ======================================================== */}
        <motion.div
          onClick={() => onClickPart('keyhole')}
          onMouseEnter={() => onHoverPart('keyhole')}
          className="absolute left-[48.8%] top-[46%] -translate-x-[50%] -translate-y-[50%] w-[7.8%] h-[7.8%] flex items-center justify-center cursor-pointer group"
          animate={{
            x: 0,
            y: isKeyholeActive ? -18 : 0,
            scale: isKeyholeActive ? 1.35 : isDefault ? 1 : 0.94,
            rotateZ: isKeyholeActive ? -15 : 0,
            opacity: isKeyholeActive || isDefault ? 1 : 0.35,
            zIndex: isKeyholeActive ? 50 : 30,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        >
          <div
            className={`relative w-full h-full transition-all duration-300 ${isKeyholeActive
              ? '[filter:brightness(0)_invert(1)_drop-shadow(0_0_20px_#67E8F9)_drop-shadow(0_0_30px_rgba(103,232,249,0.9))]'
              : '[filter:brightness(0)_invert(0.95)_drop-shadow(0_0_10px_rgba(103,232,249,0.6))] group-hover:[filter:brightness(0)_invert(1)_drop-shadow(0_0_18px_#67E8F9)]'
              }`}
          >
            <Image
              src="/keyhole.png"
              alt="Keyhole - Kunci Inovasi"
              fill
              sizes="(max-width: 768px) 30px, 45px"
              className="object-contain pointer-events-none"
              priority
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
