'use client';

import Link from 'next/link';
import { Microscope, Palette, Users, BookOpen, Shield, Heart, Coins, Eye, ArrowUpRight } from 'lucide-react';

const DEPARTMENTS = [
  {
    id: '1',
    name: 'BPH',
    slug: 'bph',
    full: 'Badan Pengurus Harian',
    description: 'Inti penggerak organisasi yang bertanggung jawab atas manajemen administratif, keuangan, dan arah kebijakan strategis Artesion.',
    color: '#72A0C1',
    icon: Shield,
    members: [
      { name: 'Irgi Setiawan', role: 'Ketua Himpunan' },
      { name: 'Muhammad Fathan', role: 'Wakil Ketua Himpunan' },
      { name: 'Aqila Begum Fahm Ara', role: 'Sekretaris Umum 1' },
      { name: 'Widya Aulianti', role: 'Sekretaris Umum 2' },
      { name: 'Aqilah Callysta Abygail Febyan', role: 'Bendahara Umum 1' },
      { name: 'Rachel Rehoboth Lumbantobing', role: 'Bendahara Umum 2' },
    ],
  },
  {
    id: '7',
    name: 'BP',
    slug: 'bp',
    full: 'Badan Pengawas',
    description: 'Bertugas mengawasi kinerja pengurus, mengevaluasi program kerja, dan memastikan seluruh aktivitas organisasi berjalan sesuai AD/ART.',
    color: '#F4A261',
    icon: Eye,
    members: [
      { name: 'Fildzah Wahyu Izzati', role: 'Wakil Ketua Badan Pengawas' },
      { name: 'Cornelius Bernard Harefa', role: 'Staff Badan Pengawas' },
      { name: 'Ar Rasyid Ibrahim Huwaidi', role: 'Staff Badan Pengawas' },
      { name: 'Ahmad Sauqhi Badrani', role: 'Staff Badan Pengawas' },
      { name: 'Okto Teguh Budi Santoso', role: 'Staff Badan Pengawas' },
      { name: 'Dzaki Aditya Nurtyahyadi', role: 'Staff Badan Pengawas' },
    ],
  },
  {
    id: '2',
    name: 'Ristek',
    slug: 'ristek',
    full: 'Riset & Teknologi',
    description: 'Departemen yang berfokus pada pengembangan riset kecerdasan buatan, inovasi teknologi, dan penyediaan wawasan teknis bagi mahasiswa AI.',
    color: '#72A0C1',
    icon: Microscope,
    members: [
      { name: 'Ahmad Ihsan Maulana', role: 'Ketua Departemen' },
      { name: 'Ayunda Nugraheni Khoerunnisa', role: 'Sekretaris & Bendahara' },
      { name: 'Razka Rafa Ramadhan', role: 'Staff Divisi Data Research Squad' },
      { name: 'Carlos Jeffrin Joshua', role: 'Staff Divisi Tech Insight' },
      { name: 'Jibril Alhafidz', role: 'Staff Divisi Inovasion' },
    ],
  },
  {
    id: '3',
    name: 'Creative',
    slug: 'creative-branding',
    full: 'Creative Branding',
    description: 'Bertanggung jawab atas visual identity Artesion, pengelolaan media sosial, serta produksi konten kreatif yang edukatif dan menarik.',
    color: '#9BBFDB',
    icon: Palette,
    members: [
      { name: 'Syahidah Asma Wardana', role: 'Ketua Departemen' },
      { name: 'Fathiyya Fitriani Refananda', role: 'Sekretaris & Bendahara' },
      { name: 'Ghafara Putri Fitrian', role: 'Staff Divisi Art-Feed' },
      { name: 'Siti Fayza Kamila', role: 'Staff Divisi Visual Identity Launch' },
      { name: 'Shabrina Ramadhani Kireina Jasmine', role: 'Staff Divisi Momentum' },
    ],
  },
  {
    id: '4',
    name: 'Unity',
    slug: 'unity',
    full: 'Sinergi & Hubungan',
    description: 'Menjalin hubungan strategis dengan pihak eksternal serta membangun kolaborasi yang inklusif antar angkatan di internal Artesion.',
    color: '#9BBFDB',
    icon: Users,
    members: [
      { name: 'Saskia Ananda Putri', role: 'Ketua Departemen' },
      { name: 'Athaya Nasywa', role: 'Sekretaris & Bendahara' },
      { name: 'Abiyyurasiddhiya Ghulmy Pamungkas', role: 'Staff Departemen' },
      { name: 'Raffi Putra Berlian', role: 'Staff Departemen' },
      { name: 'Chelsea Mayren Natashya', role: 'Staff Departemen' },
      { name: 'Nayla Shifa Aurelia', role: 'Staff Departemen' },
    ],
  },
  {
    id: '5',
    name: 'Edusion',
    slug: 'edusion',
    full: 'Edukasi & Literasi',
    description: 'Pilar utama dalam pengembangan kompetensi akademik dan literasi AI melalui program pelatihan, mentoring, dan penyediaan materi belajar.',
    color: '#72A0C1',
    icon: BookOpen,
    members: [
      { name: 'Bagas Heningswara', role: 'Ketua Departemen' },
      { name: 'Revana Ivanti Indriani', role: 'Sekretaris & Bendahara' },
      { name: 'Syalwa Syaidah', role: 'Staff Divisi' },
      { name: 'Siti Khodijah Nailah', role: 'Staff Divisi' },
      { name: 'Arifah Talitha Zahra', role: 'Staff Divisi Momentum' },
    ],
  },
  {
    id: '6',
    name: 'Fund',
    slug: 'fund',
    full: 'Fundraising & Partnership',
    description: 'Bertanggung jawab atas pengelolaan dana usaha organisasi serta membangun kemitraan strategis untuk mendukung finansial program kerja.',
    color: '#9BBFDB',
    icon: Coins,
    members: [
      { name: 'Muhammad Abrar Anggoro Putra', role: 'Ketua Departemen' },
      { name: 'Danish Hafid Wibisono', role: 'Sekretaris & Bendahara' },
      { name: 'Muhammad Ridho Dwi Kuncoro', role: 'Staff Departemen' },
      { name: 'Dhirendra Abisatya Arundaya', role: 'Staff Departemen' },
      { name: 'Thogianna Anggitouli Metanoia Sinaga', role: 'Staff Departemen' },
    ],
  },
];

export default function DepartemenPage() {
  return (
    <div className="min-h-screen pt-16 lg:pt-20 bg-background text-foreground">
      {/* Header */}
      <div className="relative py-12 lg:py-20 border-b border-border/50">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-[10px] lg:text-xs font-semibold text-accent tracking-widest uppercase mb-3">Organization Structure</span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 italic">Departemen ARTESION</h1>
          <p className="text-muted text-sm lg:text-base max-w-2xl mx-auto leading-relaxed">Sinergi antar divisi untuk membangun masa depan teknologi AI yang inklusif dan berdampak.</p>
        </div>
      </div>

      {/* Departments List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 space-y-12 lg:space-y-16">
        {DEPARTMENTS.map((dept, i) => {
          const Icon = dept.icon;
          const isEven = i % 2 === 0;

          return (
            <Link
              key={dept.id}
              href={`/departemen/${dept.slug}`}
              className="group block relative p-5 lg:p-10 rounded-2xl lg:rounded-[32px] border border-border bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 overflow-hidden shadow-2xl shadow-black/40"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-64 lg:w-80 h-64 lg:h-80 rounded-full blur-[80px] lg:blur-[100px] opacity-10 transition-opacity group-hover:opacity-20 pointer-events-none" style={{ background: dept.color }} />

              <div className={`relative grid lg:grid-cols-2 gap-8 items-start ${!isEven ? 'lg:grid-flow-dense' : ''}`}>
                {/* Info Section */}
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 shrink-0"
                        style={{ background: `${dept.color}15`, border: `1px solid ${dept.color}30` }}
                      >
                        <Icon size={20} className="lg:w-6 lg:h-6" style={{ color: dept.color }} />
                      </div>
                      <div>
                        <h2 className="font-heading font-bold text-xl lg:text-2xl text-white mb-0.5">{dept.name}</h2>
                        <p className="text-accent text-[9px] lg:text-[10px] font-bold uppercase tracking-widest">{dept.full}</p>
                      </div>
                    </div>
                    {/* Icon Indikator */}
                    <ArrowUpRight className="text-white/20 group-hover:text-white transition-colors" size={20} />
                  </div>

                  <p className="text-muted leading-relaxed text-sm lg:text-base max-w-md">{dept.description}</p>
                </div>

                {/* Team Composition Section - FULL LIST */}
                <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="bg-background/40 p-5 lg:p-6 rounded-xl lg:rounded-2xl border border-border">
                    <h3 className="font-heading font-bold text-white text-[10px] lg:text-[11px] mb-4 lg:mb-5 flex items-center gap-2 uppercase tracking-wider">
                      <span className="w-1 h-3 lg:h-4 rounded-full" style={{ background: dept.color }} />
                      Komposisi Tim
                    </h3>
                    <div className="space-y-2">
                      {dept.members.map((member, j) => (
                        <div key={j} className="flex items-center gap-3 p-2.5 lg:p-3 rounded-lg lg:rounded-xl bg-white/[0.02] border border-transparent hover:border-border hover:bg-white/[0.04] transition-all group/role">
                          <div className="w-1 h-1 lg:w-1.5 lg:h-1.5 rounded-full shrink-0" style={{ background: j === 0 ? dept.color : `${dept.color}30` }} />
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-0.5 sm:gap-2">
                            <span className="text-xs lg:text-sm font-medium text-white group-hover/role:text-accent transition-colors leading-tight">{member.name}</span>
                            <span className="text-[8px] lg:text-[9px] uppercase tracking-wider text-muted font-medium shrink-0">{member.role}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
