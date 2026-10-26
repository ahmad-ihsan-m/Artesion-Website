import Link from 'next/link';
import { ArrowRight, Microscope, Palette, Users, BookOpen, Shield, Heart, Coins, Eye, Cpu, Globe, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PublicDepartment } from '@/lib/db';

const ICON_MAP: Record<string, LucideIcon> = {
  Microscope, Palette, Users, BookOpen, Shield, Heart, Coins, Eye, Cpu, Globe, Zap,
};

function DepartmentIcon({ name, size = 22, className }: { name: string; size?: number; className?: string }) {
  const Icon = ICON_MAP[name] ?? Users;
  return <Icon size={size} className={className} />;
}

interface Props {
  departments: PublicDepartment[];
}

export default function DepartemenPreview({ departments }: Props) {
  return (
    <section id="departemen" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-block text-xs font-semibold text-accent tracking-widest uppercase mb-3">Struktur Organisasi</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">Departemen ARTESION</h2>
          </div>
          <Link href="/departemen/bph" className="flex items-center gap-2 text-sm text-accent hover:text-white font-medium transition-colors group">
            Lihat Semua
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {departments.length === 0 && (
          <p className="text-center text-muted py-12">Data departemen belum tersedia.</p>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => {
            return (
              <Link
                key={dept.id}
                href={`/departemen/${dept.slug}`}
                className="group relative p-8 rounded-3xl border border-border bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300 hover:-translate-y-1 shadow-2xl shadow-black/20"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-accent/20">
                    <DepartmentIcon name={dept.icon} size={22} className="text-accent" />
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight size={18} className="text-accent" />
                  </div>
                </div>

                <h4 className="font-heading font-bold text-white text-lg mb-1 group-hover:text-accent transition-colors">
                  {dept.name}
                </h4>
                {dept.full_name && (
                  <p className="text-accent text-[11px] mb-3 font-semibold tracking-wider uppercase">
                    {dept.full_name}
                  </p>
                )}
                <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2">{dept.description}</p>

                <div className="absolute bottom-0 left-8 right-8 h-px bg-linear-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
