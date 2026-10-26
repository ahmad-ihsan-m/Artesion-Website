import React from 'react';
import Link from 'next/link';
import { HimpunanChart } from '@/components/organization/HimpunanChart';
import { Users, ArrowLeft, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Struktur Organisasi Himpunan | Artesion IPB',
  description: 'Bagan dan struktur hierarki kepengurusan Himpunan Mahasiswa Artesion IPB University.',
};

export default function StrukturHimpunanPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-24 bg-background text-foreground transition-colors duration-200">
      {/* Background Grid & Ambient Lighting */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-accent/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        {/* Navigation & Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-6">
          <div className="space-y-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline font-mono uppercase tracking-wider mb-2 cursor-pointer"
            >
              <ArrowLeft size={13} /> Kembali ke Tentang Kami
            </Link>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-bold uppercase tracking-[0.2em] ml-3 sm:ml-4">
              <Users size={13} /> Struktur Himpunan
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
              Struktur Organisasi <span className="gradient-text">Himpunan</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl font-normal">
              Hierarki kepengurusan dan divisi dalam Kabinet Sora Artesion IPB University.
            </p>
          </div>

          <Link
            href="/struktur/badan-pengawas"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-200/70 dark:bg-white/5 border border-slate-300 dark:border-white/10 hover:bg-slate-300/60 dark:hover:bg-white/10 text-xs font-bold transition-all text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white w-fit cursor-pointer"
          >
            <ShieldCheck size={14} className="text-accent" />
            Lihat Badan Pengawas &rarr;
          </Link>
        </div>

        {/* Flowchart Presentation Canvas */}
        <div className="relative w-full rounded-[32px] sm:rounded-[40px] bg-slate-50/95 dark:bg-[#0E1526]/80 backdrop-blur-xl border border-slate-200/80 dark:border-[#72A0C1]/20 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-4 sm:p-8 lg:p-10 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />
          <div className="relative z-10">
            <HimpunanChart />
          </div>
        </div>
      </div>
    </main>
  );
}
