'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, User, Target, Microscope, Shield, Eye, Palette, Users, BookOpen, Coins } from 'lucide-react';

const DEPT_DETAILS: any = {
  ristek: {
    name: 'Riset & Teknologi',
    desc: 'Departemen yang berfokus pada pengembangan riset kecerdasan buatan, inovasi teknologi, dan penyediaan wawasan teknis bagi mahasiswa AI.',
    image: '/dept/ristek_group.jpg',
    color: '#72A0C1',
    icon: Microscope,
    proker: [
      { nama: 'INNOVASION', pj: 'Jibril Alhafidz', desc: 'Mini PKM Challenge yang bertujuan untuk melatih mahasiswa dalam menyusun ide proyek, melakukan pitching, serta mempersiapkan proyek capstone secara lebih terarah.' },
      { nama: 'DATA RESEARCH SQUAD (DASHAD)', pj: 'Razka Rafa Ramadhan', desc: 'Pembentukan tim riset spesialis yang berfokus eksplisit pada eksplorasi model AI, analisis Big Data, dan penulisan publikasi ilmiah.' },
      { nama: 'TECH INSIGHT', pj: 'Carlos Jeffrin Joshua', desc: 'Publikasi konten edukasi (Microblog/Infografis) tentang tren AI terbaru.' },
      { nama: 'Website ARTESION', pj: 'Ahmad Ihsan Maulana', desc: 'Pengembangan official website sebagai pusat informasi terintegrasi yang memuat profil kabinet dan showcase proyek anggota.' },
    ],
  },
  bp: {
    name: 'Badan Pengawas',
    desc: 'Menjalankan fungsi legislasi dan pengawasan untuk memastikan transparansi dan efisiensi kinerja kabinet.',
    image: '/dept/bp_group.jpg',
    color: '#F4A261',
    icon: Eye,
    proker: [
      { nama: 'Fungsi Legislatif', pj: 'Hafidz Syadi Ismallah H.', desc: 'Terdiri dari penjaringan aspirasi, Musyawarah Kerja, pencerdasan legislasi, dan PEMIRA.' },
      { nama: 'Fungsi Pengawasan', pj: 'Fildzah Wahyu Izzati', desc: 'Laporan bulanan, Penilaian P2P, Penilaian BP, Survei Kinerja, serta Rapat Kerja Awal & Akhir Tahun.' },
    ],
  },
  'creative-branding': {
    name: 'Creative Branding',
    desc: 'Bertanggung jawab atas visual identity Artesion, pengelolaan media sosial, serta produksi konten kreatif yang edukatif dan menarik.',
    image: '/dept/creative_group.jpg',
    color: '#9BBFDB',
    icon: Palette,
    proker: [
      { nama: 'UPGRADING', pj: 'Fathiyya Fitriani Refananda', desc: 'Program peningkatan kapasitas internal divisi kreatif dalam penguasaan tools desain.' },
      { nama: 'VISUAL IDENTITY LAUNCH', pj: 'Siti Fayza Kamila', desc: 'Peluncuran identitas visual resmi kabinet.' },
      { nama: 'ART-FEED', pj: 'Ghafara Putri Fitrian', desc: 'Pengelolaan feed media sosial yang estetik dan informatif.' },
      { nama: 'MOMENTUM', pj: 'Shabrina Ramadhani Kireina Jasmine', desc: 'Produksi konten dokumentasi kreatif dan highlight kegiatan.' },
    ],
  },
  bph: {
    name: 'BPH',
    desc: 'Inti penggerak organisasi yang bertanggung jawab atas manajemen administratif, keuangan, dan arah kebijakan strategis Artesion.',
    image: '/dept/bph_group.jpg',
    color: '#72A0C1',
    icon: Shield,
    proker: [
      { nama: 'Welcoming Party', pj: 'Aqilah Callysta Abygail Febyan', desc: 'Kegiatan penyambutan anggota baru untuk membangun kedekatan dan rasa kepemilikan terhadap organisasi.' },
      { nama: 'Rapat Pimpinan', pj: 'Muhammad Fathan', desc: 'Forum koordinasi antara ketua dan kepala departemen untuk membahas arah kebijakan dan evaluasi berkala.' },
      { nama: 'Rapat General', pj: 'Widya Aulianti', desc: 'Pertemuan rutin seluruh anggota Artesion untuk sinkronisasi program kerja antar departemen.' },
      { nama: 'Masa Pengenalan Prodi AI', pj: 'Irgi Setiawan', desc: 'Program edukatif untuk mengenalkan lingkungan akademik kepada mahasiswa baru.' },
      { nama: 'Artificial Intelligence Challenge Festival', pj: 'Aqila Begum Fahm Ara', desc: 'Kompetisi yang menantang kreativitas dalam pemecahan masalah menggunakan teknologi AI.' },
      { nama: 'Farewell Party', pj: 'Rachel Rehoboth Lumbantobing', desc: 'Acara pelepasan pengurus sebagai bentuk apresiasi atas dedikasi selama satu periode.' },
    ],
  },
  unity: {
    name: 'Sinergi & Hubungan',
    desc: 'Menjalin hubungan strategis dengan pihak eksternal serta membangun kolaborasi yang inklusif antar angkatan.',
    image: '/dept/unity_group.jpg',
    color: '#9BBFDB',
    icon: Users,
    proker: [
      { nama: 'UNICARE', pj: 'Nayla Shifa Aurelia', desc: 'Kegiatan Ulang Tahun dan Apresiasi Prestasi bagi seluruh anggota ARTESION dan Mahasiswa AI.' },
      { nama: 'UNITALK', pj: 'Chelsea Mayren Natashya', desc: 'Forum diskusi aspirasi mahasiswa AI yang akan dibahas bersama ARTESION.' },
      { nama: 'UNILEAGUE', pj: 'Abiyyurasyiddhiya Ghulmy P.', desc: 'Olahraga rutin yang diadakan untuk seluruh mahasiswa Kecerdasan Buatan.' },
      { nama: 'Magang ARTESION', pj: 'Chelsea Mayren Natashya', desc: 'Wadah belajar berorganisasi bagi mahasiswa AI tahun kedua.' },
      { nama: 'Explorasion', pj: 'Raffi Putra Berlian', desc: 'Company Visit dan Study Banding bersama organisasi lain di luar IPB.' },
      { nama: 'ARTESCAPE', pj: 'Abiyyurasyiddhiya Ghulmy P.', desc: 'Malam keakraban internal untuk mempererat hubungan antar anggota.' },
      { nama: 'AI CUP', pj: 'Raffi Putra Berlian', desc: 'Pertandingan olahraga dan kesenian internal antar angkatan Prodi AI.' },
    ],
  },
  edusion: {
    name: 'Edukasi & Literasi',
    desc: 'Pilar utama dalam pengembangan kompetensi akademik dan literasi AI melalui program pelatihan dan mentoring.',
    image: '/dept/edusion_group.jpg',
    color: '#72A0C1',
    icon: BookOpen,
    proker: [
      { nama: 'COMUSION', pj: 'Bagas Heningswara', desc: 'Klub belajar dan komunitas inklusif wadah diskusi topik coding, matematika AI, dan tren teknologi.' },
      { nama: 'EDUSION', pj: 'Salwa Syaidah', desc: 'Program asistensi akademik sebaya menjelang UTS dan UAS menggunakan konsep peer-to-peer learning.' },
      { nama: 'Community', pj: 'Siti Khodijah Nailah', desc: 'Kanal kurasi informasi terkait akademik, beasiswa, lomba, dan materi kuliah Artificial Intelligence.' },
      { nama: 'COMPESION', pj: 'Arifah Talitha Zahra', desc: 'Pembentukan tim khusus untuk mengikuti kompetisi data seperti Kaggle, Gemastik, dan Satria Data.' },
    ],
  },
  fund: {
    name: 'Fundraising & Partnership',
    desc: 'Bertanggung jawab atas pengelolaan dana usaha organisasi serta membangun kemitraan strategis.',
    image: '/dept/fund_group.jpg',
    color: '#9BBFDB',
    icon: Coins,
    proker: [
      { nama: 'ART-STORE', pj: 'Thogianna Anggitouli Metanoia Sinaga', desc: 'Produksi dan distribusi merchandise resmi seperti jaket HIMA, lanyard, dan pin.' },
      { nama: 'FINANCIAL DASHBOARD', pj: 'Dhirendra Abisatya Arundaya', desc: 'Sistem pelaporan keuangan berkala yang merinci arus masuk dan keluar dana.' },
      { nama: 'EDUPRENEUR', pj: 'Muhammad Ridho Dwi Kuncoro', desc: 'Pengembangan dan penjualan produk edukasi digital berupa e-book pemrograman dasar.' },
      { nama: 'SPONZONE', pj: 'Muhammad Abrar Anggoro Putra', desc: 'Pencarian dan pengelolaan kerja sama sponsorship dengan mitra eksternal.' },
    ],
  },
};

export default function DetailDepartemen() {
  const params = useParams();
  const slug = params.slug as string;
  const data = DEPT_DETAILS[slug];

  if (!data) return <div className="min-h-screen flex items-center justify-center text-white bg-[#0B0E14]">Department Not Found</div>;

  const Icon = data.icon;

  return (
    <main className="min-h-screen bg-[#0B0E14] text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Tombol Kembali */}
        <Link href="/departemen" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#72A0C1] transition-colors mb-8 group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold uppercase tracking-widest">Back to Departments</span>
        </Link>

        {/* --- HEADER SECTION --- */}
        <section className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${data.color}20`, border: `1px solid ${data.color}40` }}>
                <Icon size={24} style={{ color: data.color }} />
              </div>
              <h1 className="text-4xl lg:text-6xl font-black italic tracking-tighter uppercase">{data.name}</h1>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">{data.desc}</p>
          </div>

          {/* Foto Group Departemen */}
          <div className="relative aspect-video rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-transparent to-transparent z-10" />
            <Image src={data.image} alt={`Foto Group ${data.name}`} fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
        </section>

        {/* --- PROGRAM KERJA SECTION --- */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl font-bold uppercase tracking-tight">Program Unggulan</h2>
            <div className="h-px flex-1 bg-white/5" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {data.proker.map((item: any, idx: number) => (
              <div key={idx} className="glass-card p-8 rounded-3xl border border-white/5 hover:border-[#72A0C1]/30 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Target size={80} />
                </div>
                <div className="relative z-10 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-[#72A0C1]">{item.nama}</h3>
                    <span className="text-[10px] font-black px-2 py-1 bg-white/5 rounded text-gray-500 uppercase tracking-widest">Proker</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  <div className="pt-4 flex items-center gap-3 border-t border-white/5">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                      <User size={14} className="text-gray-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider leading-none">Person In Charge</p>
                      <p className="text-sm font-semibold text-white">{item.pj}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- STAFF LIST SECTION --- */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl font-bold uppercase tracking-tight">The Minds Behind</h2>
            <div className="h-px flex-1 bg-white/5" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {data.members?.map((member: any, idx: number) => (
              <div key={idx} className="group">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 mb-3 bg-white/5">
                  <Image
                    // Mencari foto berdasarkan nama slug dan index atau nama file spesifik
                    src={`/staff/${slug}-${idx + 1}.jpg`}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                  />
                  {/* Overlay gradien halus agar teks terbaca jika foto terlalu terang */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-sm font-bold text-white truncate group-hover:text-[#72A0C1] transition-colors">{member.name}</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold leading-tight mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
