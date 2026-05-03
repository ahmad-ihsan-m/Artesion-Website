import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, User, Target } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  Microscope, Palette, Users, Shield, BookOpen, Coins, Eye, Heart, Cpu, Globe, Zap,
} from 'lucide-react';
import { getDepartmentBySlug, getPengurusByDept, getProkerByDept } from '@/lib/db';

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

const ICON_MAP: Record<string, LucideIcon> = {
  Microscope, Palette, Users, Shield, BookOpen, Coins, Eye, Heart, Cpu, Globe, Zap,
};

function getIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Users;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dept = await getDepartmentBySlug(slug);
  if (!dept) return { title: 'Departemen Tidak Ditemukan' };
  return {
    title: `${dept.full_name ?? dept.name} — ARTESION`,
    description: dept.description ?? undefined,
  };
}

export default async function DetailDepartemen({ params }: Props) {
  const { slug } = await params;

  const [dept, members, proker] = await Promise.all([
    getDepartmentBySlug(slug),
    getPengurusByDept(slug),
    getProkerByDept(slug),
  ]);

  if (!dept) notFound();

  const Icon = getIcon(dept.icon);

  return (
    <main className="min-h-screen bg-[#0B0E14] text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Back button */}
        <Link href="/departemen" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#72A0C1] transition-colors mb-8 group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold uppercase tracking-widest">Back to Departments</span>
        </Link>

        {/* Header */}
        <section className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: `${dept.color}20`, border: `1px solid ${dept.color}40` }}
              >
                <Icon size={24} style={{ color: dept.color }} />
              </div>
              <div>
                <h1 className="text-4xl lg:text-6xl font-black italic tracking-tighter uppercase">
                  {dept.name}
                </h1>
                {dept.full_name && (
                  <p className="text-sm font-semibold uppercase tracking-widest mt-1" style={{ color: dept.color }}>
                    {dept.full_name}
                  </p>
                )}
              </div>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">{dept.description}</p>
          </div>

          {/* Group photo or decorative placeholder */}
          <div className="relative aspect-video rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-transparent to-transparent z-10" />
            {dept.photo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={dept.photo_url}
                alt={`Foto Group ${dept.name}`}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center" style={{ background: `${dept.color}08` }}>
                <div className="absolute inset-0 bg-grid opacity-20" />
                <span
                  className="font-heading font-black text-[8rem] select-none relative z-10"
                  style={{ color: `${dept.color}15` }}
                >
                  {dept.name.charAt(0)}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Program Kerja */}
        {proker.length > 0 && (
          <section className="mb-24">
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-bold uppercase tracking-tight">Program Unggulan</h2>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {proker.map((item) => (
                <div
                  key={item.id}
                  className="glass-card p-8 rounded-3xl border border-white/5 hover:border-[#72A0C1]/30 transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Target size={80} />
                  </div>
                  <div className="relative z-10 space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-bold text-[#72A0C1]">{item.nama}</h3>
                      <span className="text-[10px] font-black px-2 py-1 bg-white/5 rounded text-gray-500 uppercase tracking-widest">Proker</span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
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
        )}

        {/* Members */}
        {members.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-bold uppercase tracking-tight">The Minds Behind</h2>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {members.map((member) => (
                <div key={member.id} className="group">
                  <div
                    className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 mb-3 flex items-center justify-center"
                    style={{ background: member.photo_url ? undefined : `${dept.color}10` }}
                  >
                    {member.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={member.photo_url}
                        alt={member.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                      />
                    ) : (
                      <span
                        className="font-heading font-black text-5xl"
                        style={{ color: `${dept.color}40` }}
                      >
                        {member.name.charAt(0)}
                      </span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-sm font-bold text-white truncate group-hover:text-[#72A0C1] transition-colors">
                    {member.name}
                  </p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold leading-tight mt-1">
                    {member.position}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {members.length === 0 && proker.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <Users size={40} className="mx-auto mb-3 opacity-20" />
            <p>Data departemen belum lengkap.</p>
          </div>
        )}
      </div>
    </main>
  );
}
