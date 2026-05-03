'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Target, Users, Layout, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<'himpunan' | 'bp'>('himpunan');

  return (
    <main className="relative min-h-screen pt-32 pb-24 overflow-hidden bg-[#0B0E14]">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[#72A0C1]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* --- SECTION 1: ABOUT US --- */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-40">
          <div className="space-y-6 animate-fade-up">
            <div className="space-y-2">
              <p className="text-[#72A0C1] text-xs font-bold tracking-[0.2em] uppercase">About Us</p>
              <h1 className="font-heading font-black text-5xl sm:text-7xl text-white leading-[1.1]">
                Kabinet <br />
                <span className="gradient-text">Sora</span>
              </h1>
            </div>
            <p className="text-[#9CA3AF] text-base sm:text-lg leading-relaxed max-w-xl">
              <span className="text-white font-medium">Artesion IPB University</span> adalah organisasi mahasiswa yang berfokus pada pengembangan Kecerdasan Buatan. Melalui Kabinet Sora, kami berkomitmen menjadi wadah inovasi yang
              menjembatani potensi mahasiswa dengan tantangan teknologi masa depan.
            </p>
            <div className="flex items-center gap-2 text-[#4B5563] text-sm italic border-l-2 border-[#72A0C1]/30 pl-4">
              <span>"Sinergi Kecerdasan, Inovasi untuk Masa Depan"</span>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end gap-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="w-px h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
            <div className="relative group">
              <div className="absolute inset-0 bg-[#72A0C1]/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <Image src="/logo_kabinet.png" alt="Logo Artesion" width={256} height={256} className="object-contain drop-shadow-[0_0_30px_rgba(114,160,193,0.2)]" priority />
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION 2: FILOSOFI VISUAL (FULL IMAGE) --- */}
        <section className="mb-40">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight text-center">Filosofi Visual</h2>
            <div className="w-20 h-1 bg-[#72A0C1] rounded-full mx-auto" />
          </div>

          {/* Container dibuat P-0 agar gambar FULL mentok ke pinggir */}
          <div className="relative w-full rounded-[40px] overflow-hidden glass-card border border-white/5 shadow-2xl animate-fade-up p-0">
            <Image src="/filosofi_visual.png" alt="Filosofi Visual Kabinet Sora" width={1920} height={1080} className="w-full h-auto block" />
          </div>

          {/* SORA HIGHLIGHT */}
          <div className="mt-12 glass-card p-8 sm:p-12 rounded-[32px] border border-[#72A0C1]/20 bg-linear-to-r from-[#72A0C1]/10 via-transparent to-transparent flex flex-col md:flex-row items-center gap-10 relative overflow-hidden group">
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-[#72A0C1]/10 blur-[50px] rounded-full" />

            <div className="relative flex flex-col items-center flex-shrink-0">
              <div className="text-5xl sm:text-6xl font-black text-white tracking-[0.2em] uppercase drop-shadow-[0_0_15px_rgba(114,160,193,0.5)]">Sora</div>
              <div className="mt-2 px-4 py-1 rounded-full bg-[#72A0C1] text-[#0B0E14] text-[10px] font-black uppercase tracking-[0.3em]">Nama Kabinet</div>
            </div>

            <div className="flex-1 space-y-4 relative z-10 text-center md:text-left">
              <h3 className="text-white font-bold text-xl flex items-center justify-center md:justify-start gap-2">
                <Sparkles size={18} className="text-[#72A0C1]" />
                Makna Filosofis
              </h3>
              <p className="text-[#9CA3AF] text-base sm:text-lg leading-relaxed italic">
                Diambil dari bahasa Jepang yang berarti <span className="text-white font-bold underline decoration-[#72A0C1] decoration-2 underline-offset-4">"Langit"</span>. Melambangkan ruang gerak Artesion yang tidak terbatas untuk
                bereksperimen, tumbuh, dan mencapai puncak inovasi tertinggi tanpa sekat penghalang.
              </p>
            </div>
          </div>
        </section>

        {/* --- SECTION 3: VISION --- */}
        <section className="mb-40">
          <div className="relative glass-card p-16 sm:p-28 rounded-[56px] border border-white/5 overflow-hidden text-center max-w-5xl mx-auto space-y-12 animate-fade-up">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] text-white pointer-events-none leading-none select-none">
              <span className="font-serif font-black text-[300px] lg:text-[450px]">”</span>
            </div>
            <div className="absolute bottom-0 left-0 p-8 opacity-[0.03] text-white pointer-events-none leading-none select-none">
              <span className="font-serif font-black text-[300px] lg:text-[450px]">“</span>
            </div>

            <div className="relative z-10 inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#72A0C1]/10 text-[#72A0C1] text-xs font-bold uppercase tracking-[0.3em] border border-[#72A0C1]/20">
              <Target size={14} className="animate-pulse" /> Our Vision
            </div>

            <p className="text-2xl sm:text-4xl lg:text-5xl font-heading font-black text-white leading-[1.3] lg:leading-[1.25] tracking-tight italic relative z-10 max-w-4xl mx-auto px-4 sm:px-10">
              "Menjadi pusat keunggulan mahasiswa dalam pengembangan teknologi AI yang <span className="text-[#9BBFDB] drop-shadow-[0_0_10px_rgba(155,191,219,0.3)]">berintegritas</span>, inovatif, dan berdampak nyata."
            </p>
          </div>
        </section>

        {/* --- SECTION 4: STRUKTUR ORGANISASI (FULL IMAGE) --- */}
        <section className="animate-fade-up mb-20">
          <div className="flex flex-col items-center text-center mb-12 space-y-4">
            <h2 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tighter">Struktur Organisasi</h2>
            <div className="w-24 h-1.5 bg-[#72A0C1] rounded-full mx-auto" />

            <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10 mt-8 mx-auto w-fit">
              <button
                onClick={() => setActiveTab('himpunan')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'himpunan' ? 'bg-[#72A0C1] text-white shadow-lg' : 'text-[#9CA3AF] hover:text-white'}`}
              >
                <Users size={18} />
                Himpunan
              </button>
              <button
                onClick={() => setActiveTab('bp')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'bp' ? 'bg-[#72A0C1] text-white shadow-lg' : 'text-[#9CA3AF] hover:text-white'}`}
              >
                <Layout size={18} />
                Badan Pengawas
              </button>
            </div>
          </div>

          {/* Container Image - P-0 agar gambar mentok ke pinggir card */}
          <div className="relative w-full rounded-[40px] overflow-hidden glass-card border border-white/5 shadow-2xl p-0 flex items-center justify-center bg-white">
            {activeTab === 'himpunan' ? (
              <div key="himpunan" className="animate-in fade-in zoom-in duration-500 w-full flex justify-center">
                <Image src="/struktur_himpunan.png" alt="Struktur Himpunan" width={1920} height={1080} className="w-full h-auto block" priority />
              </div>
            ) : (
              <div key="bp" className="animate-in fade-in zoom-in duration-500 w-full flex justify-center">
                <Image src="/struktur_bp.png" alt="Struktur Badan Pengawas" width={1920} height={1080} className="w-full h-auto block" priority />
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
