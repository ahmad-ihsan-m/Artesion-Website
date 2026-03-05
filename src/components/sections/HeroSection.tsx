'use client';

import Link from 'next/link';
import { ArrowRight, ChevronDown, Sparkles, Users, BookOpen, Zap } from 'lucide-react';

const stats = [
  { label: 'Anggota Aktif', value: '31', icon: Users },
  { label: 'Departemen', value: '5', icon: Zap },
  { label: 'Artikel Blog', value: 'On Going', icon: BookOpen },
];

export default function HeroSection() {
  return (
    // Menggunakan min-h-[100dvh] agar tinggi pas dengan layar mobile (mengabaikan address bar)
    // Menghapus overflow-hidden agar konten tidak terpotong jika layar sangat kecil
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-x-hidden pt-20 pb-32 sm:py-0">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-[rgba(114,160,193,0.08)] via-transparent to-transparent pointer-events-none" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#72A0C1]/5 blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#4a7fa5]/5 blur-[100px] animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(114,160,193,0.25)] bg-[rgba(114,160,193,0.08)] text-[#72A0C1] text-[10px] sm:text-xs font-medium mb-6 sm:mb-8 animate-fade-up">
          <Sparkles size={12} className="animate-pulse" />
          <span>Kabinet Sora</span>
          <Sparkles size={12} className="animate-pulse" />
        </div>

        {/* Heading */}
        <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.1] sm:leading-[0.95] mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          Artesion <span className="gradient-text"> Artificial Intelligence</span>
          <br />
          <span className="text-xl sm:text-4xl lg:text-5xl xl:text-6xl text-[#9CA3AF] font-light mt-2 block">Student Association</span>
        </h1>

        {/* Divider */}
        <div className="w-20 sm:w-24 h-0.5 bg-gradient-to-r from-transparent via-[#72A0C1] to-transparent mx-auto mb-6" style={{ animationDelay: '0.2s' }} />

        {/* Description */}
        <p className="text-[#9CA3AF] text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Sinergi Kecerdasan, Inovasi untuk Masa Depan
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 sm:mb-16 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <Link
            href="/blog"
            className="w-full sm:w-auto group flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white font-semibold text-sm hover:shadow-[0_0_32px_rgba(114,160,193,0.4)] transition-all duration-300 hover:-translate-y-0.5"
          >
            Jelajahi Konten
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/about" // Diubah dari /#tentang
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-[rgba(114,160,193,0.25)] text-[#9CA3AF] font-semibold text-sm hover:text-white hover:border-[rgba(114,160,193,0.5)] hover:bg-[rgba(114,160,193,0.08)] transition-all duration-300"
          >
            Tentang Kami
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto animate-fade-up" style={{ animationDelay: '0.4s' }}>
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="glass-card rounded-2xl p-4 flex sm:flex-col items-center gap-4 sm:gap-0 text-center group hover:-translate-y-1 transition-all duration-300">
              <Icon size={16} className="text-[#72A0C1] group-hover:scale-110 transition-transform sm:mx-auto sm:mb-2" />
              <div className="text-left sm:text-center">
                <p className="font-heading font-bold text-lg sm:text-xl text-white">{value}</p>
                <p className="text-[10px] text-[#6B7280] mt-0.5 leading-tight">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator - Tersembunyi di layar sangat kecil jika konten terlalu panjang */}
      <a href="#tentang" className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 hidden xs:flex flex-col items-center gap-2 text-[#4B5563] hover:text-[#72A0C1] transition-colors z-20">
        <span className="text-[10px] tracking-widest uppercase opacity-70">Scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
