import Link from "next/link";
import { ArrowRight, BookOpen, FileText } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative glass-card rounded-3xl p-10 lg:p-16 overflow-hidden text-center">
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-[rgba(114,160,193,0.05)] via-transparent to-[rgba(74,127,165,0.05)]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-px bg-gradient-to-r from-transparent via-[#72A0C1] to-transparent opacity-30" />
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#72A0C1]/5 blur-[80px]" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#4a7fa5]/5 blur-[80px]" />

          <div className="relative">
            <span className="inline-block text-xs font-semibold text-[#72A0C1] tracking-widest uppercase mb-4">
              Bergabung & Kontribusi
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-tight">
              Akses Semua{" "}
              <span className="gradient-text">Sumber Daya</span>
              <br />
              Mahasiswa Informatika
            </h2>
            <p className="text-[#9CA3AF] text-base max-w-xl mx-auto mb-10 leading-relaxed">
              Materi kuliah, catatan, dan dokumen organisasi tersedia untuk seluruh
              anggota aktif HIMA IF Telkom University.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/materi"
                className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white font-semibold text-sm hover:shadow-[0_0_32px_rgba(114,160,193,0.4)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <FileText size={16} />
                Akses Materi
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/blog"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-[rgba(114,160,193,0.25)] text-[#9CA3AF] font-semibold text-sm hover:text-white hover:border-[rgba(114,160,193,0.5)] hover:bg-[rgba(114,160,193,0.08)] transition-all duration-300"
              >
                <BookOpen size={16} />
                Baca Blog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
