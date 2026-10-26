import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, User, Newspaper, BookOpen } from 'lucide-react';
import { getPublishedPosts } from '@/lib/db';
import { formatDate, stripHtml } from '@/lib/utils';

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
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      {/* Header */}
      <div className="relative py-16 lg:py-24 border-b border-border overflow-hidden bg-gradient-to-b from-accent/5 via-background to-background">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-accent tracking-wider uppercase mb-4 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/25">
            <Newspaper size={14} className="animate-pulse" />
            Pusat Siaran Pers Resmi
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-6xl text-slate-900 dark:text-white mb-6 tracking-tight">
            Berita & Blog <span className="gradient-text">Artesion</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-300 max-w-3xl mx-auto text-sm lg:text-base leading-relaxed font-normal">
            Pusat informasi resmi Artesion IPB University. Kanal publikasi untuk rilis edukasi <span className="text-slate-900 dark:text-white font-semibold">Infosion</span>, pusat kompetisi <span className="text-slate-900 dark:text-white font-semibold">Compesion</span>, dokumentasi{' '}
            <span className="text-slate-900 dark:text-white font-semibold">Riset AI</span>, dan apresiasi <span className="text-slate-900 dark:text-white font-semibold">Prestasi</span> Kabinet Sora.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Type Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {['Semua', 'Infosion', 'Compesion', 'Riset AI', 'Prestasi'].map((label) => {
            const isActive = category === label || (!category && label === 'Semua');
            return (
              <Link
                key={label}
                href={label === 'Semua' ? '/blog' : `/blog?category=${label}`}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-accent text-white shadow-md shadow-accent/25'
                    : 'bg-slate-200/70 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-accent/40'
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
            <Newspaper size={48} className="text-slate-400 dark:text-[#2d3748] mx-auto mb-4" />
            <p className="text-slate-600 dark:text-[#94A3B8] text-lg font-medium">Belum ada artikel dalam kategori ini.</p>
          </div>
        )}

        {/* Featured post */}
        {featured && (
          <Link href={`/blog/${featured.slug}`} className="group relative block mb-20">
            <div className="glass-card rounded-[32px] overflow-hidden flex flex-col lg:flex-row border border-slate-200/80 dark:border-white/10 hover:border-accent/40 transition-all duration-500 shadow-md hover:shadow-xl">
              {featured.cover_image ? (
                <div className="lg:w-1/2 h-72 lg:h-auto relative overflow-hidden">
                  <Image
                    src={featured.cover_image}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-accent text-white shadow-lg z-10">Rilis Terbaru</div>
                </div>
              ) : (
                <div className="lg:w-1/2 h-72 lg:h-auto bg-slate-100 dark:bg-[#0B0E14] relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <span className="font-heading font-black text-6xl lg:text-7xl text-slate-300 dark:text-white/[0.04] select-none tracking-tighter uppercase">Headline</span>
                  <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-accent text-white shadow-lg">Rilis Terbaru</div>
                </div>
              )}

              <div className="p-8 sm:p-10 lg:p-14 flex flex-col justify-center lg:w-1/2">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider"
                    style={{
                      background: `${TYPE_COLORS[featured.type] ?? TYPE_COLORS.blog}20`,
                      color: TYPE_COLORS[featured.type] ?? TYPE_COLORS.blog,
                      border: `1px solid ${TYPE_COLORS[featured.type] ?? TYPE_COLORS.blog}40`,
                    }}
                  >
                    {TYPE_LABELS[featured.type] ?? 'Blog'}
                  </span>
                </div>
                <h2 className="font-heading font-extrabold text-2xl lg:text-3xl text-slate-900 dark:text-white mb-4 group-hover:text-accent transition-colors leading-tight tracking-tight">{featured.title}</h2>
                {featured.excerpt && <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 line-clamp-3 text-sm sm:text-base font-normal italic">&ldquo;{stripHtml(featured.excerpt)}&rdquo;</p>}
                <div className="flex items-center gap-6 text-xs font-semibold text-slate-500 dark:text-slate-400">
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

        {/* Posts Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((post) => {
            const color = TYPE_COLORS[post.type] ?? TYPE_COLORS.blog;
            return (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group flex flex-col">
                <div className="glass-card rounded-[28px] overflow-hidden border border-slate-200/80 dark:border-white/10 flex flex-col h-full hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 shadow-sm hover:shadow-lg">
                  <div className="h-52 relative overflow-hidden bg-slate-100 dark:bg-[#0B0E14]">
                    {post.cover_image ? (
                      <Image
                        src={post.cover_image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="absolute inset-0 bg-grid opacity-15" />
                        <BookOpen size={40} className="text-slate-300 dark:text-white/10" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-white/90 dark:bg-black/80 backdrop-blur-sm z-10" style={{ color, border: `1px solid ${color}40` }}>
                      {TYPE_LABELS[post.type] ?? 'Blog'}
                    </div>
                  </div>
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-slate-900 dark:text-white text-lg leading-snug mb-3 line-clamp-2 group-hover:text-accent transition-colors tracking-tight">{post.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-6 font-normal">{stripHtml(post.excerpt || post.content)}</p>
                    <div className="mt-auto pt-4 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5 truncate max-w-[50%]">
                        <User size={13} className="text-accent" />
                        <span className="truncate">{post.author_name}</span>
                      </span>
                      <span className="flex items-center gap-1.5 text-accent">{formatDate(post.created_at)}</span>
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
