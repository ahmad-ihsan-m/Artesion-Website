'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, Users, Zap, BookOpen } from 'lucide-react';
import { AnimatedBackground } from './AnimatedBackground';
import { LogoIntro } from './LogoIntro';
import type { OrgStats } from '@/lib/db';

interface HeroProps {
  stats?: OrgStats;
}

export default function Hero({ stats }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Mouse Parallax Physics with Smooth Springs
  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };
  
  const bgParallaxX = useSpring(0, springConfig);
  const bgParallaxY = useSpring(0, springConfig);
  const logoParallaxX = useSpring(0, springConfig);
  const logoParallaxY = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    
    // Normalized coordinates from -1 to 1
    const xNorm = ((clientX - left) / width - 0.5) * 2;
    const yNorm = ((clientY - top) / height - 0.5) * 2;

    bgParallaxX.set(xNorm * 15);
    bgParallaxY.set(yNorm * 15);
    logoParallaxX.set(xNorm * 5);
    logoParallaxY.set(yNorm * 5);
  };

  const handleMouseLeave = () => {
    bgParallaxX.set(0);
    bgParallaxY.set(0);
    logoParallaxX.set(0);
    logoParallaxY.set(0);
  };

  // Scroll Parallax Linked Animation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.6, 0.95], [1, 0.8, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.9], [1, 0.94]);
  const heroTranslateY = useTransform(scrollYProgress, [0, 0.9], [0, 80]);

  const transitionEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  const heroStats = [
    { label: 'Anggota Aktif', value: stats ? String(stats.pengurusCount) : '31', icon: Users },
    { label: 'Departemen', value: stats ? String(stats.departmentCount) : '7', icon: Zap },
    { label: 'Artikel Blog', value: stats ? String(stats.publishedPostCount) : '0', icon: BookOpen },
  ];

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background text-foreground pt-24 pb-20 sm:py-28 transition-colors duration-200"
    >
      {/* Animated Ambient Cyber Background */}
      <AnimatedBackground mouseX={bgParallaxX} mouseY={bgParallaxY} />

      {/* Main Hero Container with Scroll Parallax */}
      <motion.div
        style={{
          opacity: shouldReduceMotion ? 1 : heroOpacity,
          scale: shouldReduceMotion ? 1 : heroScale,
          y: shouldReduceMotion ? 0 : heroTranslateY,
        }}
        className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center space-y-4 sm:space-y-6"
      >
        {/* 1. CINEMATIC LOGO INTRO CONVERGENCE */}
        <LogoIntro
          isReducedMotion={!!shouldReduceMotion}
          logoParallaxX={logoParallaxX}
          logoParallaxY={logoParallaxY}
        />

        {/* 2. BADGE */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8, ease: transitionEase }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-mono font-bold uppercase tracking-[0.25em]"
        >
          <Sparkles size={12} className="animate-pulse" />
          <span>Artesion × Kabinet Sora</span>
          <Sparkles size={12} className="animate-pulse" />
        </motion.div>

        {/* 3. HEADLINE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.1, ease: transitionEase }}
          className="space-y-2 max-w-4xl"
        >
          <h1 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-900 dark:text-white tracking-tight leading-[1.1]">
            From Human Intelligence to <br className="hidden sm:inline" />
            <span className="gradient-text">Artificial Intelligence</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 font-normal text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed pt-2">
            Himpunan Mahasiswa Kecerdasan Buatan IPB University — Sinergi Kecerdasan, Inovasi untuk Masa Depan.
          </p>
        </motion.div>

        {/* 4. CTA BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.4, ease: transitionEase }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-4 w-full sm:w-auto"
        >
          <Link
            href="/about"
            className="w-full sm:w-auto group flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-accent to-[#38BDF8] text-white font-bold text-sm hover:shadow-[0_0_35px_rgba(114,160,193,0.5)] transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-accent/25 cursor-pointer"
          >
            Jelajahi Kabinet
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/blog"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-slate-200/70 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 hover:border-accent/40 text-slate-800 dark:text-slate-300 font-semibold text-sm hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/60 dark:hover:bg-white/[0.08] transition-all duration-300 cursor-pointer"
          >
            Baca Berita & Blog
          </Link>
        </motion.div>

        {/* 5. STATS SUMMARY */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.7, ease: transitionEase }}
          className="grid grid-cols-3 gap-2 sm:gap-6 pt-6 sm:pt-10 max-w-md w-full"
        >
          {heroStats.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="glass-card rounded-2xl p-2.5 sm:p-4 flex flex-col items-center text-center border border-slate-200/80 dark:border-white/5 hover:border-accent/30 transition-colors shadow-xs"
            >
              <Icon size={16} className="text-accent mb-1 sm:mb-1.5" />
              <p className="font-heading font-black text-base xs:text-lg sm:text-2xl text-slate-900 dark:text-white tracking-tight">
                {value}
              </p>
              <p className="text-[10px] xs:text-xs text-slate-500 dark:text-slate-400 font-medium leading-tight mt-0.5">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
