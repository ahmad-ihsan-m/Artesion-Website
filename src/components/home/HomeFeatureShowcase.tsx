'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomeFeatureShowcase() {
  return (
    <section className="relative py-16 sm:py-24 bg-background text-foreground overflow-hidden transition-colors duration-200">
      {/* Ambient Cyber Grid & Glow */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-accent/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#38BDF8]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* =========================================================================
            CARD 1: PENJELASAN KABINET SORA (Teks di Kiri, Gambar di Kanan)
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[36px] sm:rounded-[48px] bg-gradient-to-br from-slate-50/95 via-slate-100/90 to-white/95 dark:from-[#111A2E]/90 dark:via-[#0D1526]/90 dark:to-[#0B0F1A]/90 border border-slate-200/80 dark:border-accent/25 backdrop-blur-2xl shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-8 sm:p-14 lg:p-16 overflow-hidden group transition-colors"
        >
          {/* Inner Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/15 blur-[90px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Text & Explanation */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono font-bold uppercase tracking-[0.2em]">
                <Compass size={13} /> Identitas Kabinet
              </div>

              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                Kabinet <span className="gradient-text">Sora</span>
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                Diambil dari bahasa Jepang yang berarti <strong className="text-slate-900 dark:text-white font-semibold underline decoration-accent decoration-2 underline-offset-4">&ldquo;Langit&rdquo;</strong>.
                Nama ini merepresentasikan ruang gerak kepengurusan yang tanpa batas untuk bereksperimen, bertumbuh, dan mencapai puncak inovasi tertinggi tanpa sekat penghalang.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-bold text-xs sm:text-sm hover:shadow-[0_0_25px_rgba(114,160,193,0.5)] transition-all duration-300 hover:-translate-y-0.5 shadow-md shadow-accent/20 cursor-pointer"
                >
                  Pelajari Filosofi Sora
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/struktur/himpunan"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-200/70 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 hover:border-accent/40 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/60 dark:hover:bg-white/[0.08] transition-all cursor-pointer"
                >
                  Struktur Pengurus
                </Link>
              </div>
            </div>

            {/* Right: Image & Clean Container */}
            <div className="lg:col-span-5 flex items-center justify-center relative order-2 lg:order-2">
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 flex items-center justify-center">
                <Image
                  src="/sora_pake_nama.png"
                  alt="Logo Kabinet Sora"
                  width={340}
                  height={340}
                  className="object-contain relative z-10 transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* =========================================================================
            CARD 2: PENJELASAN ARTESION (Gambar di Kiri, Teks di Kanan)
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[36px] sm:rounded-[48px] bg-gradient-to-bl from-slate-50/95 via-slate-100/90 to-white/95 dark:from-[#111A2E]/90 dark:via-[#0D1526]/90 dark:to-[#0B0F1A]/90 border border-slate-200/80 dark:border-[#38BDF8]/25 backdrop-blur-2xl shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-8 sm:p-14 lg:p-16 overflow-hidden group transition-colors"
        >
          {/* Inner Glow - Dark mode only */}
          <div className="hidden dark:block absolute top-0 left-0 w-80 h-80 bg-[#38BDF8]/15 blur-[90px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image & Clean Container */}
            <div className="lg:col-span-5 flex items-center justify-center relative order-2 lg:order-1">
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 flex items-center justify-center">
                <Image
                  src="/logo/artesion.png"
                  alt="Logo Artesion"
                  width={340}
                  height={340}
                  className="object-contain relative z-10 transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>
            </div>

            {/* Right: Text & Explanation */}
            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/30 text-accent dark:text-[#38BDF8] text-xs font-mono font-bold uppercase tracking-[0.2em]">
                <Sparkles size={13} /> Himpunan Mahasiswa
              </div>

              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                Tentang <span className="text-accent dark:text-[#38BDF8]">ARTESION</span>
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                <strong className="text-slate-900 dark:text-white font-semibold">ARTESION</strong> (Artificial Intelligence Student Organization) adalah Himpunan Mahasiswa Kecerdasan Buatan IPB University. Kami hadir sebagai wadah eksplorasi, inovasi, dan akselerasi kompetensi dalam kecerdasan buatan yang berintegritas dan berdampak nyata.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/about#filosofi-logo"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#38BDF8] to-accent text-white font-bold text-xs sm:text-sm hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] transition-all duration-300 hover:-translate-y-0.5 shadow-md shadow-[#38BDF8]/20 cursor-pointer"
                >
                  Filosofi Logo 3D
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/departemen"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-200/70 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 hover:border-[#38BDF8]/40 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/60 dark:hover:bg-white/[0.08] transition-all cursor-pointer"
                >
                  Divisi & Departemen
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
