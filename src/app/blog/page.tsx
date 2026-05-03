import { Metadata } from 'next';
import Link from 'next/link';
import { Clock, User, Newspaper, Beaker, Trophy, BookOpen } from 'lucide-react';
import { getPublishedPosts } from '@/lib/db';
import { formatDate } from '@/lib/utils';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Blog & News Artesion',
  description: 'Portal berita resmi Artesion IPB University. Pusat rilis pers untuk Infosion, Compesion, Riset Teknologi, dan Prestasi Mahasiswa AI.',
};

const TYPE_LABELS: Record<string, string> = {
  infosion: 'Infosion',
  compesion: 'Compesion',
  riset: 'Riset AI',
  prestasi: 'Prestasi',
  blog: 'Blog',
  news: 'Berita',
};

const TYPE_COLORS: Record<string, string> = {
  infosion: '#72A0C1',
  compesion: '#9BBFDB',
  riset: '#A0A0A0',
  prestasi: '#c0a860',
  blog: '#72A0C1',
  news: '#c0a860',
};

interface Props {
  searchParams: Promise<{ category?: string }>;
}

export default async function BlogPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const posts = await getPublishedPosts();

  // Filter logic sederhana
  const filteredPosts = category && category !== 'Semua' ? posts.filter((post) => TYPE_LABELS[post.type] === category) : posts;

  const featured = filteredPosts[0] ?? null;
  const rest = filteredPosts.slice(1);

  return (
    <div className="min-h-screen bg-[#0B0E14]">
      {/* Header */}
      <div className="relative py-16 lg:py-24 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#72A0C1]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 text-[10px] font-bold text-[#72A0C1] tracking-[0.2em] uppercase mb-4 px-4 py-1.5 rounded-full bg-[#72A0C1]/10 border border-[#72A0C1]/20">
            <Newspaper size={12} className="animate-pulse" />
            Official Press Release Hub
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-6xl text-white mb-6 tracking-tight">
            Blog & News <span className="gradient-text">Artesion</span>
          </h1>
          <p className="text-[#9CA3AF] max-w-3xl mx-auto text-sm lg:text-base leading-relaxed">
            Pusat informasi resmi Artesion IPB University. Kanal publikasi untuk rilis edukasi <span className="text-white font-medium">Infosion</span>, pusat kompetisi <span className="text-white font-medium">Compesion</span>, dokumentasi{' '}
            <span className="text-white font-medium">Riset AI</span>, dan apresiasi <span className="text-white font-medium">Prestasi</span> Kabinet Sora.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Type Filter - Menyesuaikan Screenshot 4 dengan style lama */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {['Semua', 'Infosion', 'Compesion', 'Riset AI', 'Prestasi'].map((label) => {
            const isActive = category === label || (!category && label === 'Semua');
            return (
              <Link
                key={label}
                href={label === 'Semua' ? '/blog' : `/blog?category=${label}`}
                className={`px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  isActive ? 'bg-[#72A0C1] text-white shadow-lg shadow-[#72A0C1]/20' : 'bg-white/[0.03] border border-white/5 text-[#9CA3AF] hover:text-white hover:border-[#72A0C1]/40'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-24">
            <Newspaper size={48} className="text-[#2d3748] mx-auto mb-4" />
            <p className="text-[#4B5563] text-lg">Belum ada artikel dalam kategori ini.</p>
          </div>
        )}

        {/* Featured post */}
        {featured && (
          <Link href={`/blog/${featured.slug}`} className="group relative block mb-20">
            <div className="glass-card rounded-[32px] overflow-hidden flex flex-col lg:flex-row border border-white/5 hover:border-[#72A0C1]/30 transition-all duration-500">
              {featured.cover_image ? (
                <div className="lg:w-1/2 h-72 lg:h-auto relative overflow-hidden">
                  <img src={featured.cover_image} alt={featured.title} className="w-full h-full object-cover" />
                  <div className="absolute top-8 left-8 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] bg-[#72A0C1] text-white shadow-xl">Latest Release</div>
                </div>
              ) : (
                <div className="lg:w-1/2 h-72 lg:h-auto bg-[#0B0E14] relative overflow-hidden">
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-heading font-black text-[10rem] text-white/[0.03] select-none tracking-tighter uppercase">Headline</span>
                  </div>
                  <div className="absolute top-8 left-8 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] bg-[#72A0C1] text-white shadow-xl">Latest Release</div>
                </div>
              )}

              <div className="p-10 lg:p-16 flex flex-col justify-center lg:w-1/2">
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="px-4 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest"
                    style={{
                      background: `${TYPE_COLORS[featured.type] ?? TYPE_COLORS.blog}15`,
                      color: TYPE_COLORS[featured.type] ?? TYPE_COLORS.blog,
                      border: `1px solid ${TYPE_COLORS[featured.type] ?? TYPE_COLORS.blog}30`,
                    }}
                  >
                    {TYPE_LABELS[featured.type] ?? 'Blog'}
                  </span>
                </div>
                <h2 className="font-heading font-black text-2xl lg:text-4xl text-white mb-6 group-hover:text-[#72A0C1] transition-colors leading-[1.1] uppercase tracking-tight">{featured.title}</h2>
                {featured.excerpt && <p className="text-[#9CA3AF] leading-relaxed mb-10 line-clamp-3 text-sm lg:text-base italic">&ldquo;{featured.excerpt}&rdquo;</p>}
                <div className="flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">
                  <span className="flex items-center gap-2.5">
                    <User size={14} className="text-[#72A0C1]" />
                    {featured.author_name}
                  </span>
                  <span className="flex items-center gap-2.5">
                    <Clock size={14} className="text-[#72A0C1]" />
                    {formatDate(featured.created_at)}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Posts Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {rest.map((post) => {
            const color = TYPE_COLORS[post.type] ?? TYPE_COLORS.blog;
            return (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group flex flex-col">
                <div className="glass-card rounded-[28px] overflow-hidden border border-white/5 flex flex-col h-full hover:bg-white/[0.02] transition-all duration-500 hover:-translate-y-2 hover:border-[#72A0C1]/20">
                  <div className="h-52 relative overflow-hidden">
                    {post.cover_image ? (
                      <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-[#0B0E14]">
                        <div className="absolute inset-0 bg-grid opacity-10" />
                      </div>
                    )}
                    <div className="absolute top-5 left-5 px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest" style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
                      {TYPE_LABELS[post.type] ?? 'Blog'}
                    </div>
                    <div className="absolute -bottom-6 -right-2 text-white/[0.03] select-none group-hover:text-white/[0.08] transition-colors">{post.type === 'news' ? <BookOpen size={120} /> : <Beaker size={120} />}</div>
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-white text-lg leading-tight mb-4 line-clamp-2 group-hover:text-[#72A0C1] transition-colors uppercase tracking-tight">{post.title}</h3>
                    <p className="text-[#9CA3AF] text-xs leading-relaxed line-clamp-3 mb-8 opacity-80">{post.excerpt}</p>
                    <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.15em] text-[#6B7280]">
                      <span className="flex items-center gap-2">
                        <User size={12} className="opacity-50" />
                        {post.author_name}
                      </span>
                      <span className="flex items-center gap-2 text-[#72A0C1]">{formatDate(post.created_at)}</span>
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
