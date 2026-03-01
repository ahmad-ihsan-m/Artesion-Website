import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative text-center px-4">
        <p className="font-heading font-black text-[160px] leading-none text-[rgba(114,160,193,0.06)] select-none">
          404
        </p>
        <div className="-mt-16">
          <h1 className="font-heading font-bold text-3xl text-white mb-3">Halaman Tidak Ditemukan</h1>
          <p className="text-[#6B7280] mb-8 max-w-sm mx-auto">
            Halaman yang kamu cari tidak ada atau sudah dipindahkan.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white font-semibold text-sm hover:shadow-[0_0_24px_rgba(114,160,193,0.3)] transition-all"
            >
              <Home size={15} />
              Ke Beranda
            </Link>
            <Link
              href="/blog"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[rgba(114,160,193,0.25)] text-[#9CA3AF] font-semibold text-sm hover:text-white hover:border-[rgba(114,160,193,0.5)] transition-all"
            >
              <ArrowLeft size={15} />
              Baca Blog
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
