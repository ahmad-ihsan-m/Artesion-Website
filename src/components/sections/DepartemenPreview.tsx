import Link from "next/link";
import { ArrowRight, Code2, Palette, Megaphone, Users, BookOpen, Globe, Trophy, Wrench } from "lucide-react";

const departments = [
  { icon: Code2, name: "PSDM", full: "Pengembangan SDM", desc: "Pengembangan sumber daya manusia dan kompetensi anggota.", color: "#72A0C1" },
  { icon: Megaphone, name: "Humas", full: "Hubungan Masyarakat", desc: "Komunikasi eksternal dan hubungan dengan berbagai pihak.", color: "#9BBFDB" },
  { icon: Palette, name: "Kominfo", full: "Komunikasi & Informatika", desc: "Pengelolaan media sosial, desain, dan publikasi digital.", color: "#72A0C1" },
  { icon: BookOpen, name: "Akademik", full: "Departemen Akademik", desc: "Mendukung kebutuhan akademik dan bimbingan belajar anggota.", color: "#9BBFDB" },
  { icon: Trophy, name: "Kesma", full: "Kesejahteraan Mahasiswa", desc: "Program beasiswa, kesehatan, dan kesejahteraan anggota.", color: "#72A0C1" },
  { icon: Globe, name: "Hublu", full: "Hubungan Luar", desc: "Kerjasama dan relasi dengan organisasi luar kampus.", color: "#9BBFDB" },
  { icon: Wrench, name: "Riset & Tek", full: "Riset & Teknologi", desc: "Penelitian, pengembangan teknologi, dan inovasi.", color: "#72A0C1" },
  { icon: Users, name: "Kewirausahaan", full: "Departemen Wirausaha", desc: "Program kewirausahaan dan inkubasi bisnis mahasiswa.", color: "#9BBFDB" },
];

export default function DepartemenPreview() {
  return (
    <section id="departemen" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-block text-xs font-semibold text-[#72A0C1] tracking-widest uppercase mb-3">
              Struktur Organisasi
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
              Departemen HIMA IF
            </h2>
          </div>
          <Link
            href="/departemen"
            className="flex items-center gap-2 text-sm text-[#72A0C1] hover:text-white font-medium transition-colors group"
          >
            Lihat Semua
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {departments.map(({ icon: Icon, name, full, desc, color }) => (
            <Link
              key={name}
              href={`/departemen#${name.toLowerCase()}`}
              className="glass-card rounded-2xl p-5 group hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                style={{ background: `${color}18`, border: `1px solid ${color}33` }}
              >
                <Icon size={18} style={{ color }} />
              </div>
              <h4 className="font-heading font-semibold text-white text-sm mb-1">{name}</h4>
              <p className="text-[#72A0C1] text-xs mb-2 font-medium">{full}</p>
              <p className="text-[#6B7280] text-xs leading-relaxed">{desc}</p>

              <div className="mt-4 flex items-center gap-1 text-xs text-[#72A0C1] opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Lihat Detail</span>
                <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
