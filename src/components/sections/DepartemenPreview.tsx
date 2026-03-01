'use client';

import Link from 'next/link';
import { ArrowRight, Microscope, Palette, Users, BookOpen, Shield, Heart } from 'lucide-react';

const departments = [
  {
    icon: Microscope,
    name: 'Ristek',
    full: 'Riset & Teknologi',
    desc: 'Fokus pada pengembangan riset AI dan inovasi teknologi cerdas.',
    href: '/departemen#ristek',
  },
  {
    icon: Palette,
    name: 'Creative',
    full: 'Creative Branding',
    desc: 'Mengelola identitas visual, media sosial, dan konten kreatif Artesion.',
    href: '/departemen#creative-branding',
  },
  {
    icon: BookOpen,
    name: 'Edusion',
    full: 'Edukasi & Literasi',
    desc: 'Pusat pengembangan materi dan peningkatan literasi teknologi AI.',
    href: '/departemen#edusion',
  },
  {
    icon: Users,
    name: 'Unity',
    full: 'Sinergi & Hubungan',
    desc: 'Membangun kolaborasi internal dan hubungan eksternal yang solid.',
    href: '/departemen#unity',
  },
  {
    icon: Shield,
    name: 'BPH',
    full: 'Badan Pengurus Harian',
    desc: 'Inti penggerak organisasi dan manajemen administratif Artesion.',
    href: '/departemen#bph',
  },
  {
    icon: Heart,
    name: 'Internal',
    full: 'Manajemen Organisasi',
    desc: 'Fokus pada kesejahteraan anggota dan kesehatan internal organisasi.',
    href: '/departemen#internal',
  },
];

export default function DepartemenPreview() {
  return (
    <section id="departemen" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-block text-xs font-semibold text-accent tracking-widest uppercase mb-3">Struktur Organisasi</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">Departemen ARTESION</h2>
          </div>
          <Link href="/departemen" className="flex items-center gap-2 text-sm text-accent hover:text-white font-medium transition-colors group">
            Lihat Semua
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map(({ icon: Icon, name, full, desc, href }) => (
            <Link key={name} href={href} className="group relative p-8 rounded-3xl border border-border bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300 hover:-translate-y-1 shadow-2xl shadow-black/20">
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-accent/20">
                  <Icon size={22} className="text-accent" />
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight size={18} className="text-accent" />
                </div>
              </div>

              <h4 className="font-heading font-bold text-white text-lg mb-1 group-hover:text-accent transition-colors">{name}</h4>
              <p className="text-accent text-[11px] mb-3 font-semibold tracking-wider uppercase">{full}</p>
              <p className="text-muted text-sm leading-relaxed mb-4">{desc}</p>

              {/* Decorative line on hover */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-linear-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
