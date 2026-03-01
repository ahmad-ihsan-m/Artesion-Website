import { Target, Eye, Heart, Award } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Profesionalisme',
    desc: 'Mengedepankan standar kerja yang tinggi dan integritas dalam setiap kegiatan organisasi Artesion.',
  },
  {
    icon: Eye,
    title: 'Transparansi',
    desc: 'Keterbukaan informasi kepada seluruh anggota sebagai bentuk akuntabilitas organisasi yang sehat.',
  },
  {
    icon: Heart,
    title: 'Kolaborasi',
    desc: 'Membangun sinergi antar divisi dan angkatan untuk mencapai inovasi yang berdampak luas.',
  },
  {
    icon: Award,
    title: 'Inovasi',
    desc: 'Mendorong kreativitas dan eksplorasi teknologi AI dalam setiap program kerja kami.',
  },
];

export default function AboutSection() {
  return (
    <section id="tentang" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold text-[#72A0C1] tracking-widest uppercase mb-3">Tentang Kami</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-4">Mengenal Artesion</h2>
          <div className="accent-divider w-24 mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Text Content */}
          <div>
            <h3 className="font-heading font-bold text-2xl text-white mb-4 leading-tight">
              Satu visi, <span className="gradient-text">ekosistem inovasi</span>
            </h3>
            <p className="text-[#9CA3AF] leading-relaxed mb-4">
              Artesion (Artificial Intelligence Student Association) adalah organisasi kemahasiswaan yang berfokus pada pengembangan potensi mahasiswa di bidang kecerdasan buatan dan teknologi masa depan.
            </p>
            <p className="text-[#9CA3AF] leading-relaxed mb-6">
              Berdasarkan draf kepengurusan terbaru, kami bergerak dengan dukungan 6 divisi fungsional dan lebih dari 40 pengurus berdedikasi untuk menciptakan wadah belajar yang adaptif dan solutif.
            </p>

            <div className="flex flex-wrap gap-3">
              {['Periode 2024/2025', '6 Divisi Utama', '40+ Pengurus', 'AI Driven'].map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium border border-[rgba(114,160,193,0.2)] text-[#72A0C1] bg-[rgba(114,160,193,0.06)]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Visual Card (Quote Ketua Umum) */}
          <div className="relative">
            <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[rgba(114,160,193,0.05)] to-transparent" />
              <div className="relative">
                {/* Logo Artesion Mini */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center mb-6 shadow-[0_0_24px_rgba(114,160,193,0.4)]">
                  <span className="font-heading font-black text-2xl text-white">A</span>
                </div>
                <blockquote className="text-[#D1D5DB] text-lg leading-relaxed italic mb-6">
                  &ldquo;Membangun generasi mahasiswa yang tidak hanya mahir secara teknis, tetapi juga memiliki integritas dan semangat kolaborasi yang kuat.&rdquo;
                </blockquote>
                <div className="flex items-center gap-3">
                  {/* Inisial WA dari Wanda Amaliyah (sesuai CSV) */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center text-white text-xs font-bold">WA</div>
                  <div>
                    <p className="text-white text-sm font-semibold">Wanda Amaliyah</p>
                    <p className="text-[#6B7280] text-xs">Ketua Umum Artesion 2024/2025</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating decoration */}
            <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full border border-[rgba(114,160,193,0.1)] animate-float" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full border border-[rgba(114,160,193,0.08)] animate-float" style={{ animationDelay: '3s' }} />
          </div>
        </div>

        {/* Core Values Section */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card rounded-2xl p-6 group hover:-translate-y-1 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[rgba(114,160,193,0.1)] border border-[rgba(114,160,193,0.2)] flex items-center justify-center mb-4 group-hover:bg-[rgba(114,160,193,0.15)] transition-colors">
                <Icon size={18} className="text-[#72A0C1]" />
              </div>
              <h4 className="font-heading font-semibold text-white mb-2">{title}</h4>
              <p className="text-[#6B7280] text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
