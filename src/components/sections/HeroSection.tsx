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
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-100" />
      <div className="absolute inset-0 bg-gradient-radial from-[rgba(114,160,193,0.08)] via-transparent to-transparent" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#72A0C1]/5 blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#4a7fa5]/5 blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(114,160,193,0.25)] bg-[rgba(114,160,193,0.08)] text-[#72A0C1] text-xs font-medium mb-8 animate-fade-up">
          <Sparkles size={12} className="animate-pulse" />
          <span>Kabiner Sora</span>
          <Sparkles size={12} className="animate-pulse" />
        </div>

        {/* Heading */}
        <h1 className="font-heading font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-[0.95] mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          Artesion <span className="gradient-text"> Artificial Intelligence</span>
          <br />
          <span className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-[#9CA3AF] font-light mt-2 block">Student Association</span>
        </h1>

        {/* Divider */}
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#72A0C1] to-transparent mx-auto mb-6" style={{ animationDelay: '0.2s' }} />

        {/* Description */}
        <p className="text-[#9CA3AF] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Sinergi Kecerdasan, Inovasi untuk Masa Depan
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <Link
            href="/blog"
            className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white font-semibold text-sm hover:shadow-[0_0_32px_rgba(114,160,193,0.4)] transition-all duration-300 hover:-translate-y-0.5"
          >
            Jelajahi Konten
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/#tentang"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[rgba(114,160,193,0.25)] text-[#9CA3AF] font-semibold text-sm hover:text-white hover:border-[rgba(114,160,193,0.5)] hover:bg-[rgba(114,160,193,0.08)] transition-all duration-300"
          >
            Tentang Kami
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto animate-fade-up" style={{ animationDelay: '0.4s' }}>
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="glass-card rounded-2xl p-4 text-center group hover:-translate-y-1 transition-all duration-300">
              <Icon size={16} className="mx-auto mb-2 text-[#72A0C1] group-hover:scale-110 transition-transform" />
              <p className="font-heading font-bold text-xl text-white">{value}</p>
              <p className="text-[10px] text-[#6B7280] mt-0.5 leading-tight">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#tentang" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#4B5563] hover:text-[#72A0C1] transition-colors">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
