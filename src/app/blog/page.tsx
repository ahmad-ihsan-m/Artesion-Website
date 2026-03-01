import { Metadata } from 'next';
import Link from 'next/link';
import { Clock, User, Sparkles } from 'lucide-react';
import { MOCK_POSTS } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';

// Metadata SEKARANG AMAN karena file ini jadi Server Component (tidak ada 'use client')
export const metadata: Metadata = {
  title: 'Blog & Wawasan AI',
  description: 'Artikel, riset, dan berita terkini dari Himpunan Mahasiswa Kecerdasan Buatan IPB University',
};

const categories = ['Semua', 'Riset AI', 'Event', 'Prestasi', 'Akademik'];

const categoryColors: Record<string, string> = {
  'Riset AI': '#72A0C1',
  Event: '#9BBFDB',
  Prestasi: '#c0a860',
  Akademik: '#72A0C1',
  AgriUX: '#9BBFDB',
  default: '#72A0C1',
};

export default function BlogPage() {
  const posts = MOCK_POSTS;
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative py-16 lg:py-24 border-b border-border/50 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 text-[10px] font-bold text-accent tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
            <Sparkles size={10} />
            Insight & Discovery
          </span>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white mb-4 tracking-tight">
            Blog & Wawasan <span className="text-accent italic">AI</span>
          </h1>
          <p className="text-muted max-w-2xl mx-auto text-sm lg:text-base leading-relaxed">Eksplorasi artikel teknologi, berita kegiatan himpunan, dan wawasan terkini mengenai kecerdasan buatan dari keluarga besar Artesion.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Category Filter - Catatan: Karena ini Server Component, 
            button ini sementara hanya visual. Kalau mau interaktif, 
            bagian ini harus dipisah ke file komponen tersendiri. */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                cat === 'Semua' ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'bg-white/[0.03] border border-border text-muted hover:text-white hover:border-accent/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {featured && (
          <Link href={`/blog/${featured.slug}`} className="group relative block mb-16">
            <div className="glass-card rounded-[32px] overflow-hidden flex flex-col lg:flex-row border border-border hover:bg-white/[0.03] transition-all duration-500 shadow-2xl shadow-black/40">
              <div className="lg:w-1/2 h-64 lg:h-auto bg-gradient-to-br from-accent/10 to-background relative overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-heading font-black text-[12rem] text-white/5 select-none transition-transform duration-700 group-hover:scale-110">01</span>
                </div>
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-accent text-white shadow-lg">Terbaru</div>
              </div>

              <div className="p-8 lg:p-12 flex flex-col justify-center lg:w-1/2">
                <div className="flex items-center gap-2 mb-6">
                  <span
                    className="px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider"
                    style={{
                      background: `${categoryColors[featured.category] ?? categoryColors.default}15`,
                      color: categoryColors[featured.category] ?? categoryColors.default,
                      border: `1px solid ${categoryColors[featured.category] ?? categoryColors.default}30`,
                    }}
                  >
                    {featured.category}
                  </span>
                </div>
                <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white mb-4 group-hover:text-accent transition-colors leading-tight">{featured.title}</h2>
                <p className="text-muted leading-relaxed mb-8 line-clamp-3 text-sm lg:text-base">{featured.excerpt}</p>
                <div className="flex items-center gap-6 text-[11px] font-bold uppercase tracking-widest text-muted/60">
                  <span className="flex items-center gap-2">
                    <User size={14} className="text-accent" />
                    {featured.author_name}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={14} className="text-accent" />
                    {formatDate(featured.created_at)}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Post Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((post, i) => {
            const color = categoryColors[post.category] ?? categoryColors.default;
            return (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group flex flex-col">
                <div className="glass-card rounded-[24px] overflow-hidden border border-border flex flex-col h-full hover:bg-white/[0.03] transition-all duration-500 hover:-translate-y-2">
                  <div className="h-48 bg-gradient-to-br from-accent/[0.05] to-background relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid opacity-10" />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider" style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
                      {post.category}
                    </div>
                    <div className="absolute -bottom-4 -right-2 font-heading font-black text-7xl text-white/5 select-none group-hover:text-white/10 transition-colors">{String(i + 2).padStart(2, '0')}</div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-white text-lg leading-snug mb-3 line-clamp-2 group-hover:text-accent transition-colors">{post.title}</h3>
                    <p className="text-muted text-xs leading-relaxed line-clamp-2 mb-6">{post.excerpt}</p>
                    <div className="mt-auto pt-5 border-t border-border/50 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-muted/50">
                      <span className="flex items-center gap-2">
                        <User size={12} />
                        {post.author_name}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock size={12} />
                        {formatDate(post.created_at)}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
