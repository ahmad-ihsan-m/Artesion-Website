import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  Microscope, Palette, Shield, BookOpen, Coins, Eye, Heart, Cpu, Globe, Zap,
} from 'lucide-react';
import { getDepartments, getAllPengurus } from '@/lib/db';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Departemen ARTESION',
  description: 'Struktur organisasi dan komposisi tim setiap departemen Artesion IPB University.',
};

const ICON_MAP: Record<string, LucideIcon> = {
  Microscope, Palette, Users, Shield, BookOpen, Coins, Eye, Heart, Cpu, Globe, Zap,
};

function getIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Users;
}

export default async function DepartemenPage() {
  const [departments, allPengurus] = await Promise.all([
    getDepartments(),
    getAllPengurus(),
  ]);

  // Group pengurus by department slug
  const membersByDept = allPengurus.reduce<Record<string, typeof allPengurus>>((acc, p) => {
    const key = p.department;
    if (!acc[key]) acc[key] = [];
    acc[key].push(p);
    return acc;
  }, {});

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

      {/* Empty state */}
      {departments.length === 0 && (
        <div className="text-center py-24 text-muted">
          Data departemen belum tersedia.
        </div>
      )}

      {/* Departments List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 space-y-12 lg:space-y-16">
        {departments.map((dept, i) => {
          const Icon = getIcon(dept.icon);
          const members = membersByDept[dept.slug] ?? [];
          const isEven = i % 2 === 0;

          return (
            <Link
              key={dept.id}
              href={`/departemen/${dept.slug}`}
              className="group block relative p-5 lg:p-10 rounded-2xl lg:rounded-[32px] border border-border bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 overflow-hidden shadow-2xl shadow-black/40"
            >
              {/* Background Glow */}
              <div
                className="absolute top-0 right-0 w-64 lg:w-80 h-64 lg:h-80 rounded-full blur-[80px] lg:blur-[100px] opacity-10 transition-opacity group-hover:opacity-20 pointer-events-none"
                style={{ background: dept.color }}
              />

              <div className={`relative grid lg:grid-cols-2 gap-8 items-start ${!isEven ? 'lg:grid-flow-dense' : ''}`}>
                {/* Info Section */}
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 shrink-0"
                        style={{ background: `${dept.color}15`, border: `1px solid ${dept.color}30` }}
                      >
                        <Icon size={20} style={{ color: dept.color }} />
                      </div>
                      <div>
                        <h2 className="font-heading font-bold text-xl lg:text-2xl text-white mb-0.5">{dept.name}</h2>
                        {dept.full_name && (
                          <p className="text-accent text-[9px] lg:text-[10px] font-bold uppercase tracking-widest">{dept.full_name}</p>
                        )}
                      </div>
                    </div>
                    <ArrowUpRight className="text-white/20 group-hover:text-white transition-colors" size={20} />
                  </div>
                  <p className="text-muted leading-relaxed text-sm lg:text-base max-w-md">{dept.description}</p>
                </div>

                {/* Team Composition */}
                <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="bg-background/40 p-5 lg:p-6 rounded-xl lg:rounded-2xl border border-border">
                    <h3 className="font-heading font-bold text-white text-[10px] lg:text-[11px] mb-4 lg:mb-5 flex items-center gap-2 uppercase tracking-wider">
                      <span className="w-1 h-3 lg:h-4 rounded-full" style={{ background: dept.color }} />
                      Komposisi Tim
                    </h3>

                    {members.length === 0 ? (
                      <p className="text-muted text-xs">Data anggota belum tersedia.</p>
                    ) : (
                      <div className="space-y-2">
                        {members.map((member, j) => (
                          <div
                            key={member.id}
                            className="flex items-center gap-3 p-2.5 lg:p-3 rounded-lg lg:rounded-xl bg-white/[0.02] border border-transparent hover:border-border hover:bg-white/[0.04] transition-all group/role"
                          >
                            <div className="w-1 h-1 lg:w-1.5 lg:h-1.5 rounded-full shrink-0" style={{ background: j === 0 ? dept.color : `${dept.color}30` }} />
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-0.5 sm:gap-2">
                              <span className="text-xs lg:text-sm font-medium text-white group-hover/role:text-accent transition-colors leading-tight">{member.name}</span>
                              <span className="text-[8px] lg:text-[9px] uppercase tracking-wider text-muted font-medium shrink-0">{member.position}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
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
