import { Eye, Target, CheckCircle2 } from 'lucide-react';

const misi = [
  'Membina karakter, etika, dan kompetensi mahasiswa AI IPB University agar menjadi insan yang profesional dan berdaya saing global.',
  'Mendorong iklim riset dan pengembangan teknologi kecerdasan buatan sebagai solusi atas tantangan di sektor pertanian, kelautan, dan biosains tropika.',
  'Membangun ekosistem kolaborasi yang sinergis dan inklusif dengan berbagai pemangku kepentingan, baik di dalam maupun di luar lingkungan kampus.',
  'Mengakselerasi transformasi teknologi AI untuk pencerahan, kemaslahatan, dan peningkatan kualitas hidup masyarakat luas.'
];

export default function VisiMisiSection() {
  return (
    <section id="visi-misi" className="py-24 relative bg-[rgba(17,24,37,0.3)]">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold text-[#72A0C1] tracking-widest uppercase mb-3">Visi & Misi</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-4">Arah & Tujuan Organisasi</h2>
          <div className="accent-divider w-24 mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Visi */}
          <div className="glass-card rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[rgba(114,160,193,0.06)] to-transparent rounded-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center shadow-[0_0_20px_rgba(114,160,193,0.3)]">
                  <Eye size={22} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-[#72A0C1] font-semibold tracking-widest uppercase">Our Vision</p>
                  <h3 className="font-heading font-bold text-xl text-white">Visi</h3>
                </div>
              </div>

              <div className="border-l-2 border-[#72A0C1] pl-6">
                <p className="text-[#D1D5DB] text-lg leading-relaxed italic">
                  &ldquo;Menjadikan ARTESION sebagai pusat pergerakan mahasiswa Kecerdasan Buatan yang unggul, adaptif, dan berjiwa techno-socio entrepreneur, guna mendorong inovasi teknologi pada bidang pertanian, kelautan, dan biosains
                  tropika secara berkelanjutan.&rdquo;
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {['Unggul', 'Inovatif', 'Berdampak', 'Berkelanjutan'].map((kw) => (
                  <span key={kw} className="px-3 py-1 rounded-full text-xs border border-[rgba(114,160,193,0.2)] text-[#72A0C1] bg-[rgba(114,160,193,0.06)]">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Misi */}
          <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-[rgba(114,160,193,0.06)] to-transparent rounded-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4a7fa5] to-[#72A0C1] flex items-center justify-center shadow-[0_0_20px_rgba(114,160,193,0.3)]">
                  <Target size={22} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-[#72A0C1] font-semibold tracking-widest uppercase">Our Mission</p>
                  <h3 className="font-heading font-bold text-xl text-white">Misi</h3>
                </div>
              </div>

              <ul className="space-y-4">
                {misi.map((item, i) => (
                  <li key={i} className="flex gap-3 items-start group">
                    <div className="flex-shrink-0 mt-0.5">
                      <CheckCircle2 size={16} className="text-[#72A0C1] group-hover:scale-110 transition-transform" />
                    </div>
                    <p className="text-[#9CA3AF] text-sm leading-relaxed group-hover:text-[#D1D5DB] transition-colors">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
