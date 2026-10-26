'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Target, Users, Layout, Sparkles } from 'lucide-react';
import LogoPhilosophy from '@/components/philosophy/LogoPhilosophy';
import VisionMissionFlipCard from '@/components/about/VisionMissionFlipCard';
import { HimpunanChart } from '@/components/organization/HimpunanChart';
import { BadanPengawasChart } from '@/components/organization/BadanPengawasChart';

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<'himpunan' | 'bp'>('himpunan');

  return (
    <main className="relative min-h-screen pt-32 pb-24 overflow-hidden bg-background text-foreground transition-colors duration-200">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-32 relative z-10">
        {/* --- SECTION 1: HERO TENTANG KAMI --- */}
        <section className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-bold uppercase tracking-[0.2em]">
              <Sparkles size={13} /> Tentang Kami
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
              Mengenal <br />
              <span className="gradient-text">ARTESION</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-normal">
              <strong className="text-slate-900 dark:text-white font-semibold">ARTESION</strong> (Artificial Intelligence Student Organization) adalah Himpunan Mahasiswa Kecerdasan Buatan di IPB University. Kami hadir sebagai wadah eksplorasi, inovasi, dan kolaborasi untuk
              menjembatani potensi mahasiswa dengan tantangan teknologi masa depan.
            </p>
            <div className="flex items-center gap-2 text-slate-500 dark:text-[#94A3B8] text-sm italic border-l-2 border-accent/40 pl-4">
              <span>&ldquo;Sinergi Kecerdasan, Inovasi untuk Masa Depan&rdquo;</span>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end gap-6 sm:gap-8 animate-fade-up select-none" style={{ animationDelay: '0.1s' }}>
            {/* Logo Artesion */}
            <div className="relative group">
              <div className="relative w-32 h-32 sm:w-44 sm:h-44 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <Image
                  src="/LOGO_ARTESION.png"
                  alt="Logo Artesion"
                  width={180}
                  height={180}
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Vertical Divider Line */}
            <div className="w-[1.5px] h-24 sm:h-32 bg-gradient-to-b from-transparent via-slate-300 dark:via-white/25 to-transparent shrink-0" />

            {/* Logo Kabinet Sora */}
            <div className="relative group">
              <div className="relative w-32 h-32 sm:w-44 sm:h-44 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <Image
                  src="/sora_pake_nama.png"
                  alt="Logo Kabinet Sora"
                  width={180}
                  height={180}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION 2: FILOSOFI LOGO (INTERACTIVE 3D EXPLODED VIEW) --- */}
        <section className="mb-40 -mx-6 lg:-mx-8">
          <LogoPhilosophy />

          {/* SORA HIGHLIGHT */}
          <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-12">
            <div className="glass-card p-8 sm:p-12 rounded-[32px] border border-slate-200/80 dark:border-[#72A0C1]/20 bg-gradient-to-r from-accent/10 via-transparent to-transparent flex flex-col md:flex-row items-center gap-10 relative overflow-hidden group shadow-md">
              <div className="hidden dark:block absolute -left-10 -top-10 w-40 h-40 bg-accent/10 blur-[50px] rounded-full" />

              <div className="relative flex items-center justify-center flex-shrink-0">
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                  <Image
                    src="/sora_kabinet.png"
                    alt="Logo Kabinet Sora"
                    width={160}
                    height={160}
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="space-y-3 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-bold uppercase tracking-wider border border-accent/25">
                  Nama Kabinet
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-wide">Filosofi & Makna Sora</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
                  Diambil dari bahasa Jepang yang berarti <span className="text-slate-900 dark:text-white font-bold underline decoration-accent decoration-2 underline-offset-4">&ldquo;Langit&rdquo;</span>. Melambangkan ruang gerak Artesion yang tidak terbatas untuk
                  bereksperimen, tumbuh, dan mencapai puncak inovasi tertinggi tanpa sekat penghalang.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION 3: 3D FLIP VISION & MISSION --- */}
        <section className="mb-40 animate-fade-up">
          <VisionMissionFlipCard />
        </section>

        {/* --- SECTION 4: STRUKTUR ORGANISASI --- */}
        <section className="animate-fade-up mb-20">
          <div className="flex flex-col items-center text-center mb-12 space-y-4">
            <h2 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Struktur Organisasi</h2>
            <div className="w-24 h-1.5 bg-accent rounded-full mx-auto" />

            <div className="flex p-1 bg-slate-200/80 dark:bg-white/5 rounded-2xl border border-slate-300 dark:border-white/10 mt-8 mx-auto w-fit">
              <button
                onClick={() => setActiveTab('himpunan')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer ${activeTab === 'himpunan' ? 'bg-accent text-white shadow-md shadow-accent/20' : 'text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white'}`}
              >
                <Users size={18} />
                Himpunan
              </button>
              <button
                onClick={() => setActiveTab('bp')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer ${activeTab === 'bp' ? 'bg-accent text-white shadow-md shadow-accent/20' : 'text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white'}`}
              >
                <Layout size={18} />
                Badan Pengawas
              </button>
            </div>
          </div>

          {/* Interactive Code-Driven Flowchart */}
          <div className="relative w-full rounded-[32px] sm:rounded-[40px] bg-slate-50/95 dark:bg-[#0E1526]/80 backdrop-blur-xl border border-slate-200/80 dark:border-accent/20 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-4 sm:p-8 lg:p-10 transition-all overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              {activeTab === 'himpunan' ? (
                <div key="himpunan" className="animate-in fade-in zoom-in duration-300 w-full">
                  <HimpunanChart />
                </div>
              ) : (
                <div key="bp" className="animate-in fade-in zoom-in duration-300 w-full">
                  <BadanPengawasChart />
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
