'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Users, Sparkles, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import TiltCard from '@/components/departemen/TiltCard';

const departmentList = [
  {
    slug: 'bph',
    name: 'BPH',
    fullName: 'Badan Pengurus Harian',
    tagline: 'Pusat kepemimpinan, manajemen strategis, dan tata kelola organisasi.',
    image: '/Foto_Kabinet/BPH/BPH-Enhanced-NR.jpg',
    memberCount: 6,
    color: '#72A0C1',
  },
  {
    slug: 'bp',
    name: 'Badan Pengawas',
    fullName: 'Badan Pengawas (BP)',
    tagline: 'Pengawasan, evaluasi, dan penjaminan mutu pelaksanaan program kerja.',
    image: '/Foto_Kabinet/BP/BP-Enhanced-NR.jpg',
    memberCount: 7,
    color: '#38BDF8',
  },
  {
    slug: 'unity',
    name: 'Strategic Relations',
    fullName: 'Strategic Relations (UNITY)',
    tagline: 'Jembatan relasi eksternal, kolaborasi strategis, dan jejaring mitra.',
    image: '/Foto_Kabinet/Unity/UNITY.jpg',
    memberCount: 6,
    color: '#818CF8',
  },
  {
    slug: 'anov',
    name: 'Education',
    fullName: 'Education (ANOV)',
    tagline: 'Pusat pengembangan akademik, pelatihan AI, dan kompetensi mahasiswa.',
    image: '/Foto_Kabinet/Anov/ANOV.jpg',
    memberCount: 5,
    color: '#67E8F9',
  },
  {
    slug: 'restech',
    name: 'Research & Technology',
    fullName: 'Research & Technology (RESTECH)',
    tagline: 'Pusat riset AI terdepan, teknologi komputasi, dan inovasi ilmiah.',
    image: '/Foto_Kabinet/Restech/RESTECH.jpg',
    memberCount: 5,
    color: '#38BDF8',
  },
  {
    slug: 'fund',
    name: 'Finance & Business',
    fullName: 'Finance & Business (FUND)',
    tagline: 'Pengelolaan finansial, kemandirian dana, dan kewirausahaan.',
    image: '/Foto_Kabinet/Fund/FUND.jpg',
    memberCount: 5,
    color: '#FBBF24',
  },
  {
    slug: 'cnb',
    name: 'Creative & Branding',
    fullName: 'Creative & Branding (CNB)',
    tagline: 'Eksplorasi visual kreatif, branding identitas, dan media publikasi.',
    image: '/Foto_Kabinet/CNB/CNB.jpg',
    memberCount: 5,
    color: '#F472B6',
  },
];

export default function HomeDepartmentGallery() {
  return (
    <section id="pengurus" className="relative py-20 sm:py-28 bg-background text-foreground overflow-hidden transition-colors duration-200">
      {/* Ambient Grid & Background Lighting */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[500px] bg-accent/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[400px] bg-[#38BDF8]/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-slate-200/80 dark:border-white/10 pb-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono font-bold uppercase tracking-[0.2em]">
              <Users size={13} /> Pengurus Kabinet Sora
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white tracking-tight">
              Struktur & <span className="gradient-text">Departemen</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl font-normal">
              Mengenal lebih dekat tim penggerak di setiap departemen dan badan dalam Kabinet Sora Artesion IPB University. Arahkan kursor ke foto untuk melihat detail divisi.
            </p>
          </div>

          <Link
            href="/departemen"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-200/70 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 hover:border-accent text-accent hover:text-white hover:bg-accent text-xs sm:text-sm font-bold transition-all w-fit group shadow-xs cursor-pointer"
          >
            Lihat Semua Pengurus
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3D Interactive Photo Grid with TiltCard and Hover Overlays */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {departmentList.map((dept, index) => (
            <motion.div
              key={dept.slug}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/departemen/${dept.slug}`} className="block group">
                <TiltCard
                  maxTilt={10}
                  scale={1.03}
                  glare={true}
                  className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#111827] border border-white/10 group-hover:border-[#72A0C1]/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)] group-hover:shadow-[0_15px_40px_rgba(114,160,193,0.25)] transition-all duration-300"
                >
                  {/* Department Group Photo */}
                  <Image
                    src={dept.image}
                    alt={`Foto Bersama ${dept.fullName}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    priority={index < 3}
                  />

                  {/* Dark Vignette Gradient (Always slightly visible for depth) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                  {/* Base Label (Visible by default) */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10 transition-opacity duration-300 group-hover:opacity-0">
                    <div className="px-3.5 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/15 text-white font-heading font-bold text-xs sm:text-sm">
                      {dept.name}
                    </div>
                    <span className="text-[11px] font-mono text-white/70 bg-black/40 px-2.5 py-1 rounded-lg backdrop-blur-sm">
                      {dept.memberCount} Anggota
                    </span>
                  </div>

                  {/* Full Hover Reveal Overlay (Slides/Fades in on Hover) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/95 via-[#0D1526]/85 to-black/50 backdrop-blur-sm p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                    {/* Top Badge */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#72A0C1]/20 border border-[#72A0C1]/40 text-[#72A0C1] text-[10px] font-mono font-bold uppercase tracking-wider">
                        <Sparkles size={11} /> {dept.name}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                        <ExternalLink size={14} />
                      </div>
                    </div>

                    {/* Department Name & Tagline */}
                    <div className="space-y-2 translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="font-heading font-black text-lg sm:text-xl text-white tracking-tight leading-snug">
                        {dept.fullName}
                      </h3>
                      <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">
                        {dept.tagline}
                      </p>
                      <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-[#38BDF8]">
                        <span>Buka Halaman Departemen</span>
                        <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
