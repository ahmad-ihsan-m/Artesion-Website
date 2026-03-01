'use client';

import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";
import { formatDate } from "@/lib/utils";

// Mock data — Disesuaikan dengan vibe Artesion
const posts = [
  {
    id: "1",
    title: "Workshop AI Inovasion: Implementasi Machine Learning di Pertanian",
    excerpt: "Divisi Ristek Artesion baru saja menyelesaikan workshop intensif mengenai penggunaan sensor tanah berbasis AI.",
    category: "Event",
    author_name: "Ahmad Ihsan",
    created_at: "2024-12-01",
    slug: "workshop-ai-pertanian",
  },
  {
    id: "2",
    title: "Panduan Riset: Mencari Dataset Biosains untuk Pemula",
    excerpt: "Bingung mulai riset dari mana? Berikut daftar sumber dataset terbuka untuk project AI bertema lingkungan.",
    category: "Edusion",
    author_name: "Bagas H.",
    created_at: "2024-11-28",
    slug: "panduan-riset-biosains",
  },
  {
    id: "3",
    title: "Artesion Launch: Identitas Baru untuk Inovasi Tanpa Batas",
    excerpt: "Mengenal lebih dalam filosofi di balik logo dan nama baru Artesion sebagai pusat pergerakan AI IPB.",
    category: "Berita",
    author_name: "Syahidah Asma",
    created_at: "2024-11-20",
    slug: "artesion-launch",
  },
];

export default function LatestBlogSection() {
  return (
    <section className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-block text-xs font-semibold text-accent tracking-widest uppercase mb-3">
              Terbaru
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
              Blog & Berita
            </h2>
          </div>
          <Link
            href="/blog"
            className="flex items-center gap-2 text-sm text-accent hover:text-white font-medium transition-colors group"
          >
            Semua Artikel
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group relative flex flex-col rounded-3xl border border-border bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-2xl shadow-black/40"
            >
              {/* Cover placeholder */}
              <div className="h-48 bg-linear-to-br from-accent/10 to-transparent relative overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-20" />
                
                {/* Badge Kategori */}
                <div className="absolute bottom-4 left-5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
                  {post.category}
                </div>
                
                {/* Nomor Urut Decoration */}
                <div className="absolute top-4 right-6 font-heading font-black text-6xl text-white/5 select-none group-hover:text-accent/10 transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-heading font-bold text-white text-lg leading-snug mb-3 line-clamp-2 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed line-clamp-2 mb-6 flex-1">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-[11px] text-muted">
                    <User size={12} className="text-accent" />
                    <span>{post.author_name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-muted">
                    <Clock size={12} />
                    <span>{formatDate(post.created_at)}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}