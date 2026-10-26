'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, User, Sparkles, BookOpen, Newspaper } from 'lucide-react';
import { formatDate, stripHtml } from '@/lib/utils';
import type { PublicPost } from '@/lib/db';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  posts: PublicPost[];
}

const TYPE_CONFIG: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  blog: { label: 'Artikel Blog', icon: BookOpen, color: '#72A0C1' },
  news: { label: 'Berita & Info', icon: Newspaper, color: '#38BDF8' },
};

export default function LatestBlogSection({ posts }: Props) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'blog' | 'news'>('all');

  const filteredPosts = posts.filter((post) => {
    if (activeFilter === 'all') return true;
    return post.type === activeFilter;
  });

  return (
    <section id="blog-section" className="relative py-24 sm:py-32 bg-background text-foreground overflow-hidden transition-colors duration-200">
      {/* Ambient Grid & Background Lighting */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[500px] bg-accent/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[400px] bg-[#38BDF8]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200/80 dark:border-white/10 pb-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono font-bold uppercase tracking-[0.2em]">
              <Sparkles size={13} /> Wawasan & Publikasi
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white tracking-tight">
              Blog & <span className="gradient-text">Berita Terkini</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl font-normal">
              Eksplorasi artikel ilmiah AI, wawasan teknologi, liputan kegiatan mahasiswa, dan berita terbaru dari Kabinet Sora Artesion IPB University.
            </p>
          </div>

          {/* Filter Tabs & "Semua Artikel" Button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex p-1 bg-slate-200/80 dark:bg-white/5 backdrop-blur-md rounded-2xl border border-slate-300 dark:border-white/10">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-accent text-white shadow-md shadow-accent/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Semua
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('blog')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === 'blog'
                    ? 'bg-accent text-white shadow-md shadow-accent/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Blog
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('news')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === 'news'
                    ? 'bg-accent text-white shadow-md shadow-accent/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Berita
              </button>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-200/70 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 hover:border-accent text-accent hover:text-white hover:bg-accent text-xs font-bold transition-all group shadow-xs cursor-pointer"
            >
              Semua Artikel
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16 px-4 rounded-3xl bg-slate-100 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 max-w-lg mx-auto space-y-3">
            <BookOpen size={36} className="mx-auto text-slate-400 dark:text-slate-500" />
            <p className="text-slate-600 dark:text-slate-300 font-medium text-sm">Belum ada artikel untuk kategori ini.</p>
            <Link
              href="/blog"
              className="inline-block text-xs text-accent hover:underline font-bold"
            >
              Lihat seluruh arsip blog &rarr;
            </Link>
          </div>
        )}

        {/* Interactive Animated Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => {
              const typeInfo = TYPE_CONFIG[post.type] || TYPE_CONFIG.blog;
              const TypeIcon = typeInfo.icon;

              return (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group relative flex flex-col h-full rounded-[28px] sm:rounded-[32px] bg-gradient-to-b from-slate-50/95 via-slate-100/90 to-white/95 dark:from-[#111A2E]/90 dark:via-[#0D1526]/90 dark:to-[#0A0F1D]/90 border border-slate-200/80 dark:border-[#72A0C1]/20 hover:border-accent dark:hover:border-[#72A0C1]/60 shadow-lg dark:shadow-[0_12px_35px_rgba(0,0,0,0.6)] hover:shadow-xl dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(114,160,193,0.3)] transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                  >
                    {/* Top Cover Image Area */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-[#0A0E1A]">
                      {post.cover_image ? (
                        <Image
                          src={post.cover_image}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-slate-200 via-slate-100 to-white dark:from-[#162238] dark:via-[#0E1526] dark:to-[#0A0F1D] flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 bg-grid opacity-30" />
                          <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                            <Sparkles size={28} />
                          </div>
                        </div>
                      )}

                      {/* Vignette Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-black/30 dark:from-[#0D1526] dark:via-transparent dark:to-black/30 pointer-events-none" />

                      {/* Floating Type & Dept Badges */}
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/90 dark:bg-[#0B0E14]/90 backdrop-blur-md text-accent dark:text-[#9BBFDB] border border-slate-200 dark:border-[#72A0C1]/40 shadow-sm">
                          <TypeIcon size={13} />
                          <span>{typeInfo.label}</span>
                        </div>
                        {post.department && (
                          <div className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-slate-900/80 dark:bg-black/70 backdrop-blur-md text-white border border-white/20">
                            {post.department}
                          </div>
                        )}
                      </div>

                      {/* Large Index Number Watermark */}
                      <div className="absolute top-2 right-4 font-heading font-black text-5xl text-slate-400/20 dark:text-white/5 select-none group-hover:text-accent/30 dark:group-hover:text-[#72A0C1]/20 transition-colors pointer-events-none">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between space-y-4">
                      <div className="space-y-2.5">
                        <h3 className="font-heading font-bold text-lg sm:text-xl text-slate-900 dark:text-white leading-snug group-hover:text-accent transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-2 font-normal">
                          {stripHtml(post.excerpt || post.content) || 'Baca selengkapnya untuk mempelajari ulasan mendalam mengenai artikel ini.'}
                        </p>
                      </div>

                      {/* Meta Information & CTA Link */}
                      <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-3">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-300 font-medium">
                          <div className="flex items-center gap-2 truncate max-w-[50%]">
                            <div className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center text-accent flex-shrink-0">
                              <User size={12} />
                            </div>
                            <span className="truncate">{post.author_name || 'Admin Artesion'}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-300 flex-shrink-0">
                            <Clock size={13} className="text-accent" />
                            <span>{formatDate(post.created_at)}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1 text-xs font-bold text-accent group-hover:underline transition-colors">
                          <span>Baca Selengkapnya</span>
                          <div className="w-6 h-6 rounded-full bg-accent/10 dark:bg-white/[0.04] group-hover:bg-accent/20 flex items-center justify-center transition-colors">
                            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
