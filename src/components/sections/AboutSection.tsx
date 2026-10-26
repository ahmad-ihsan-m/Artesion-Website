import { Target, Eye, Heart, Award, Quote } from 'lucide-react';
import Image from 'next/image';

const values = [
  {
    icon: Target,
    title: 'Profesionalisme',
    desc: 'Mengedepankan standar kerja tinggi dan integritas dalam setiap gerak organisasi.',
  },
  {
    icon: Eye,
    title: 'Transparansi',
    desc: 'Keterbukaan informasi sebagai fondasi akuntabilitas organisasi yang sehat.',
  },
  {
    icon: Heart,
    title: 'Kolaborasi',
    desc: 'Sinergi lintas divisi untuk menciptakan inovasi yang berdampak luas.',
  },
  {
    icon: Award,
    title: 'Inovasi',
    desc: 'Eksplorasi teknologi AI yang kreatif dalam setiap program kerja kami.',
  },
];

export default function AboutSection() {
  return (
    <section id="tentang" className="py-24 relative overflow-hidden bg-[#0B0E14]">
      {/* Dekorasi Latar Belakang */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#72A0C1]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#72A0C1]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-[10px] font-black text-[#72A0C1] tracking-[0.3em] uppercase mb-4 px-4 py-1.5 rounded-full bg-[#72A0C1]/10 border border-[#72A0C1]/20">Tentang Artesion</span>
          <h2 className="font-heading font-black text-4xl sm:text-5xl text-white mb-6 tracking-tighter italic uppercase">
            Satu Visi, <span className="gradient-text pr-2 inline-block">Ekosistem Inovasi</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#72A0C1] to-transparent mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white leading-tight">
                Mengenal <span className="text-[#72A0C1]">Kabinet Sora</span>
              </h3>
              <p className="text-[#9CA3AF] text-lg leading-relaxed italic">&ldquo;Artesion IPB University adalah organisasi mahasiswa yang berfokus pada pengembangan Kecerdasan Buatan.&rdquo;</p>
              <p className="text-[#9CA3AF] leading-relaxed">Sebagai wadah sinergi, kami berkomitmen menjadi jembatan antara potensi mahasiswa Kecerdasan Buatan dengan tantangan teknologi masa depan melalui inovasi yang berintegritas.</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                { label: 'Periode 2025/2026', bold: true },
                { label: '7 Departemen Utama', bold: false },
                { label: '39 Pengurus', bold: true },
                { label: 'AI Driven', bold: false },
              ].map((tag) => (
                <span
                  key={tag.label}
                  className={`px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest font-black border border-white/5 transition-colors hover:border-[#72A0C1]/30 ${tag.bold ? 'bg-[#72A0C1]/10 text-[#72A0C1]' : 'bg-white/5 text-gray-400'}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          {/* Visual Card (Quote Ketua Umum) */}
          <div className="relative group">
            <div className="absolute inset-0 bg-[#72A0C1]/20 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="glass-card rounded-[40px] p-10 relative overflow-hidden border border-white/10 shadow-2xl">
              <div className="absolute -top-10 -right-10 opacity-5 group-hover:rotate-12 transition-transform duration-700">
                <Quote size={200} className="text-white" />
              </div>

              <div className="relative space-y-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center shadow-lg transform -rotate-3 group-hover:rotate-0 transition-transform">
                  <Image src="/sora_pake_nama.png" alt="Logo" width={32} height={32} className="object-contain" />
                </div>

                <blockquote className="text-white text-xl leading-relaxed font-medium italic">
                  &ldquo;Membangun generasi mahasiswa yang tidak hanya mahir secara teknis, tetapi juga memiliki integritas dan semangat kolaborasi yang kuat.&rdquo;
                </blockquote>

                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-[#72A0C1]/30 flex items-center justify-center text-[#72A0C1] font-black text-sm">IS</div>
                  <div>
                    <p className="text-white font-bold text-sm tracking-tight uppercase">Irgi Setiawan</p>
                    <p className="text-[#72A0C1] text-[10px] font-black uppercase tracking-widest mt-1">Ketua Himpunan 2025/2026</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card rounded-3xl p-8 group hover:-translate-y-2 transition-all duration-500 border border-white/5 hover:border-[#72A0C1]/30">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-[#72A0C1]/20 transition-all duration-500 transform group-hover:rotate-6">
                <Icon size={22} className="text-[#72A0C1]" />
              </div>
              <h4 className="font-bold text-white mb-3 text-lg">{title}</h4>
              <p className="text-[#9CA3AF] text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
