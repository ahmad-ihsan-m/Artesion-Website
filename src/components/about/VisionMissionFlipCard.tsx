'use client';

import React, { useState } from 'react';
import { Eye, Target, RefreshCw } from 'lucide-react';

const missions = [
  {
    number: '01',
    title: 'Pembinaan Karakter & Kompetensi',
    desc: 'Membina karakter, etika, dan kompetensi mahasiswa AI IPB University agar menjadi insan profesional dan berdaya saing global.',
  },
  {
    number: '02',
    title: 'Riset & Inovasi Tropika',
    desc: 'Mendorong iklim riset dan pengembangan teknologi AI sebagai solusi atas tantangan di sektor pertanian, kelautan, dan biosains tropika.',
  },
  {
    number: '03',
    title: 'Ekosistem Kolaboratif',
    desc: 'Membangun ekosistem kolaborasi yang sinergis dan inklusif dengan berbagai pemangku kepentingan di dalam maupun luar kampus.',
  },
  {
    number: '04',
    title: 'Dampak Sosial & Kemaslahatan',
    desc: 'Mengakselerasi transformasi teknologi AI untuk pencerahan, kemaslahatan, dan peningkatan kualitas hidup masyarakat luas.',
  },
];

export default function VisionMissionFlipCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="w-full max-w-5xl mx-auto py-6 [perspective:1200px] select-none">
      {/* 3D Flip Card Container */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
        className="relative w-full min-h-[440px] sm:min-h-[480px] cursor-pointer transition-all duration-700 [transform-style:preserve-3d] group"
        style={{
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* =========================================================================
            FRONT SIDE: OUR VISION
            ========================================================================= */}
        <div className="absolute inset-0 w-full h-full rounded-[40px] sm:rounded-[56px] bg-slate-50/95 dark:bg-[#0E1526]/90 backdrop-blur-2xl border border-slate-200/80 dark:border-[#72A0C1]/30 shadow-xl dark:shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_30px_rgba(114,160,193,0.15)] p-8 sm:p-16 lg:p-20 flex flex-col items-center justify-between text-center overflow-hidden [backface-visibility:hidden] transition-colors">
          {/* Ambient Lighting & Quote Marks */}
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-accent/15 blur-[90px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-[#38BDF8]/10 blur-[90px] rounded-full pointer-events-none" />
          
          <div className="absolute top-0 right-0 p-8 opacity-[0.04] text-slate-900 dark:text-white pointer-events-none leading-none select-none">
            <span className="font-serif font-black text-[250px] lg:text-[380px]">”</span>
          </div>
          <div className="absolute bottom-0 left-0 p-8 opacity-[0.04] text-slate-900 dark:text-white pointer-events-none leading-none select-none">
            <span className="font-serif font-black text-[250px] lg:text-[380px]">“</span>
          </div>

          {/* Top Badge */}
          <div className="relative z-10 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent/15 text-accent text-xs font-bold uppercase tracking-[0.25em] border border-accent/30 shadow-xs">
            <Eye size={14} className="animate-pulse" /> Visi Kami
          </div>

          {/* Main Vision Statement */}
          <div className="relative z-10 max-w-3xl my-auto py-6">
            <p className="text-xl sm:text-3xl lg:text-4xl font-heading font-black text-slate-900 dark:text-white leading-[1.35] tracking-tight italic">
              &ldquo;Menjadi pusat pergerakan mahasiswa Kecerdasan Buatan yang <span className="text-accent drop-shadow-[0_0_15px_rgba(114,160,193,0.4)]">unggul</span>, adaptif, dan berjiwa <span className="text-accent dark:text-[#38BDF8] drop-shadow-[0_0_15px_rgba(56,189,248,0.4)]">techno-socio entrepreneur</span> guna mendorong inovasi teknologi masa depan.&rdquo;
            </p>
          </div>

          {/* Bottom Flip Action Hint */}
          <div className="relative z-10 flex items-center gap-2 text-xs font-mono text-accent bg-accent/10 px-4 py-1.5 rounded-full border border-accent/25 group-hover:bg-accent/20 transition-all">
            <RefreshCw size={12} className="animate-spin-slow" />
            <span>Arahkan kursor / sentuh untuk melihat <strong>Misi Kami</strong> &rarr;</span>
          </div>
        </div>

        {/* =========================================================================
            BACK SIDE: OUR MISSION (Flipped 180deg)
            ========================================================================= */}
        <div
          className="absolute inset-0 w-full h-full rounded-[40px] sm:rounded-[56px] bg-slate-100/95 dark:bg-[#0C1222]/95 backdrop-blur-2xl border-2 border-accent/40 dark:border-[#38BDF8]/40 shadow-xl dark:shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(56,189,248,0.2)] p-6 sm:p-12 lg:p-14 flex flex-col justify-between overflow-hidden [backface-visibility:hidden] transition-colors"
          style={{
            transform: 'rotateY(180deg)',
          }}
        >
          {/* Ambient Lighting */}
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-accent/15 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#818CF8]/10 blur-[100px] rounded-full pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 pb-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent text-xs font-bold uppercase tracking-[0.25em] border border-accent/30">
              <Target size={14} /> Misi Kami
            </div>
            <span className="text-xs text-slate-600 dark:text-slate-300 font-medium hidden sm:inline-block">
              4 Pilar Utama Misi Artesion
            </span>
          </div>

          {/* 4 Mission Points Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-auto py-2">
            {missions.map((mission) => (
              <div
                key={mission.number}
                className="p-3.5 sm:p-4 rounded-2xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 hover:border-accent/40 dark:hover:border-[#38BDF8]/40 hover:bg-white dark:hover:bg-white/[0.06] transition-all flex items-start gap-3 shadow-xs"
              >
                <div className="flex-shrink-0 w-7 h-7 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent font-mono font-bold text-xs">
                  {mission.number}
                </div>
                <div className="space-y-1 text-left">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                    {mission.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-200 leading-relaxed font-normal">
                    {mission.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Flip Action Hint */}
          <div className="relative z-10 flex items-center justify-center gap-2 text-xs text-accent bg-accent/10 px-4 py-1.5 rounded-full border border-accent/25 w-fit mx-auto">
            <RefreshCw size={12} className="animate-spin-slow" />
            <span>Arahkan kursor keluar / sentuh untuk kembali ke <strong>Visi Kami</strong> &larr;</span>
          </div>
        </div>
      </div>
    </div>
  );
}
