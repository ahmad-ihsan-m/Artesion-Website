'use client';

import { useState } from 'react'; // Tambahkan useState
import Image from 'next/image';
import { Sparkles, Target, Lightbulb, Cpu, Globe, ShieldCheck, Hexagon, Palette, Zap, Users, Layout } from 'lucide-react';

export default function AboutPage() {
  // State untuk mengontrol tampilan struktur organisasi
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

        {/* --- SECTION 2: FILOSOFI LOGO --- */}
        <section className="mb-40">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight">Filosofi Visual</h2>
            <div className="w-20 h-1 bg-[#72A0C1] rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filosofiData.map((item, idx) => (
              <div key={idx} className="glass-card p-8 rounded-[32px] border border-white/5 hover:border-[#72A0C1]/30 transition-all group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-[#72A0C1]/10 transition-colors">
                  <item.icon className="text-[#72A0C1]" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 glass-card p-8 rounded-[32px] border border-white/5 bg-gradient-to-r from-[#72A0C1]/5 to-transparent flex flex-col md:flex-row items-center gap-8">
            <div className="text-4xl font-black text-[#72A0C1]/20 tracking-[0.2em] select-none uppercase">Sora</div>
            <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">
              Diambil dari bahasa Jepang yang berarti <span className="text-white font-semibold">"Langit"</span>. Melambangkan ruang gerak Artesion yang tidak terbatas untuk bereksperimen, tumbuh, dan mencapai puncak inovasi tertinggi.
            </p>
          </div>
        </section>

        {/* --- SECTION 3: VISI & MISI --- */}
        <section className="mb-40 space-y-24">
          <div className="relative glass-card p-12 sm:p-20 rounded-[48px] border border-white/5 overflow-hidden text-center max-w-4xl mx-auto space-y-8 animate-fade-up">
            <div className="absolute -top-12 -right-12 opacity-[0.02] pointer-events-none">
              <Target size={400} />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#72A0C1]/10 text-[#72A0C1] text-xs font-bold uppercase tracking-[0.2em]">
              <Target size={14} /> Our Vision
            </div>
            <p className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight italic relative z-10">
              "Menjadi pusat keunggulan mahasiswa dalam pengembangan teknologi AI yang <span className="text-[#72A0C1]">berintegritas</span>, inovatif, dan berdampak nyata."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {misiList.map((misi, index) => (
              <div
                key={index}
                className="group glass-card p-10 rounded-3xl border border-white/5 hover:border-[#72A0C1]/40 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden animate-fade-up"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <span className="absolute -bottom-6 -right-2 text-[120px] font-black text-white/[0.02] pointer-events-none group-hover:text-[#72A0C1]/[0.05] transition-colors">0{index + 1}</span>
                <div className="flex items-start gap-8 relative z-10">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-[#72A0C1]/20 transition-all duration-500 transform group-hover:rotate-6">
                    <misi.icon className="text-[#72A0C1]" size={28} />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-[#72A0C1] transition-colors">{misi.title}</h3>
                    <p className="text-[#9CA3AF] text-base leading-relaxed">{misi.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- SECTION 4: STRUKTUR ORGANISASI --- */}
        <section className="animate-fade-up mb-20">
          <div className="flex flex-col items-center text-center mb-12 space-y-4">
            <h2 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tighter">Struktur Organisasi</h2>
            <div className="w-24 h-1.5 bg-[#72A0C1] rounded-full" />

            {/* Pilihan Himpunan & BP */}
            <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10 mt-8">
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
                Badan Pengurus
              </button>
            </div>
          </div>

          {/* Container Image dengan transisi */}
          <div className="relative w-full rounded-[40px] overflow-hidden glass-card border border-white/5 shadow-2xl min-h-[400px] flex items-center justify-center">
            {activeTab === 'himpunan' ? (
              <div className="animate-in fade-in zoom-in duration-500 w-full">
                <Image
                  src="/struktur_himpunan.png" // Pastikan file ini ada
                  alt="Struktur Himpunan"
                  width={1920}
                  height={1080}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
            ) : (
              <div className="animate-in fade-in zoom-in duration-500 w-full">
                <Image
                  src="/struktur_bp.png" // Pastikan file ini ada
                  alt="Struktur Badan Pengurus"
                  width={1920}
                  height={1080}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

// --- STATIC DATA TETAP SAMA ---
const filosofiData = [
  { title: 'Sirkuit Inti', desc: 'Melambangkan kecerdasan buatan sebagai pusat dari segala inovasi dan riset yang dikembangkan.', icon: Cpu },
  { title: 'Heksagon', desc: 'Bentuk geometris yang melambangkan efisiensi, stabilitas, dan keterhubungan antar anggota.', icon: Hexagon },
  { title: 'Artesion Blue', desc: 'Mencerminkan profesionalisme, teknologi tinggi, dan kejernihan berpikir dalam berorganisasi.', icon: Palette },
];

const misiList = [
  { title: 'Edukasi Terstruktur', description: 'Meningkatkan pemahaman mahasiswa mengenai fundamental hingga implementasi AI melalui program pelatihan yang inklusif.', icon: Lightbulb },
  { title: 'Riset Kreatif', description: 'Mendorong terciptanya proyek teknologi inovatif seperti "Navi-Eye" sebagai solusi nyata bagi masyarakat.', icon: Cpu },
  { title: 'Sinergi Komunitas', description: 'Membangun jejaring luas dengan berbagai pihak industri dan komunitas global untuk memperkaya wawasan anggota.', icon: Globe },
  { title: 'Etika Teknologi', description: 'Menanamkan nilai-nilai tanggung jawab moral dalam setiap pengembangan teknologi kecerdasan buatan.', icon: ShieldCheck },
];
