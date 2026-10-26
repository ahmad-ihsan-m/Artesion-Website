import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Target, Sparkles } from 'lucide-react';
import { departments, departmentList } from '@/data/departments';
import DepartmentTabs from '@/components/departemen/DepartmentTabs';
import DepartmentHeader from '@/components/departemen/DepartmentHeader';
import DepartmentHero from '@/components/departemen/DepartmentHero';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return departmentList.map((dept) => ({
    slug: dept.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const department = departments[slug?.toLowerCase()];

  if (!department) {
    return { title: 'Departemen Tidak Ditemukan' };
  }

  return {
    title: `${department.fullName} (${department.name}) — ARTESION`,
    description: department.description,
  };
}

export default async function DepartmentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const department = departments[slug?.toLowerCase()];

  if (!department) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-foreground pt-16 lg:pt-20 pb-24 transition-colors duration-200">
      {/* 1. Horizontal Department Navigation Tabs */}
      <DepartmentTabs currentSlug={department.slug} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-500 dark:text-gray-400 hover:text-accent transition-colors group cursor-pointer"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>

      {/* 2. Department Header */}
      <DepartmentHeader department={department} />

      {/* 3. Main Composition: Portrait Kiri -> Foto Departemen Tengah (4:5) -> Portrait Kanan + Semua Anggota */}
      <DepartmentHero department={department} />

      {/* 4. Section Detail Departemen (Stacked Vertically: Atas & Bawah) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
        <div className="flex flex-col gap-6 sm:gap-8">
          {/* SECTION 1 (ATAS): Card Fokus & Misi (Full Width Horizontal) */}
          <div className="w-full bg-slate-50/95 dark:bg-white/[0.02] rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl dark:shadow-black/40 backdrop-blur-md space-y-4">
            {/* Label Kecil */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-bold uppercase tracking-wider">
              <Sparkles size={13} className="text-accent" />
              Tentang Departemen
            </div>

            {/* Judul Fokus & Misi */}
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight leading-snug">
              Fokus & Misi {department.name}
            </h2>

            {/* Deskripsi */}
            <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed max-w-4xl font-normal">
              {department.description}
            </p>
          </div>

          {/* SECTION 2 (BAWAH): Container Program Kerja Unggulan */}
          {department.proker && department.proker.length > 0 && (
            <div className="w-full bg-slate-50/95 dark:bg-white/[0.02] rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl dark:shadow-black/40 backdrop-blur-md">
              {/* Header Proker (Flex Row: Kiri & Kanan) */}
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 pb-5 mb-6 sm:mb-8">
                {/* Kiri: Ikon Target + Label */}
                <div className="flex items-center gap-2.5 text-accent font-bold text-xs sm:text-sm uppercase tracking-widest">
                  <Target size={16} className="text-accent" />
                  <span>Program Kerja Unggulan</span>
                </div>

                {/* Kanan: Badge Jumlah Proker */}
                <span className="px-3.5 py-1 rounded-full bg-slate-200/80 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-gray-300">
                  {department.proker.length} Proker
                </span>
              </div>

              {/* Daftar Proker: CSS Grid (Mobile: 1 kol, Tablet: 2 kol, Desktop: 3 kol) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {department.proker.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-2xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5 hover:border-accent/40 hover:bg-white dark:hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between group/card shadow-sm hover:shadow-md"
                  >
                    <div>
                      {/* Judul Proker */}
                      <h3 className="font-heading font-bold text-slate-900 dark:text-white text-sm sm:text-base tracking-wide uppercase mb-2 group-hover/card:text-accent transition-colors leading-snug">
                        {item.nama}
                      </h3>

                      {/* Deskripsi Proker */}
                      <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                        {item.description}
                      </p>
                    </div>

                    {/* Penanggung Jawab (PJ) */}
                    <div className="text-xs text-slate-500 dark:text-gray-400 flex items-center gap-2 pt-3 border-t border-slate-200 dark:border-white/5 mt-auto">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span className="truncate">
                        PJ: <strong className="text-slate-800 dark:text-gray-200 font-semibold">{item.pj}</strong>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
