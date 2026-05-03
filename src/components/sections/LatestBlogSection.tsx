import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { PublicPost } from "@/lib/db";

interface Props {
  posts: PublicPost[];
}

const TYPE_LABELS: Record<string, string> = {
  blog: "Blog",
  news: "Berita",
};

export default function LatestBlogSection({ posts }: Props) {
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

        {posts.length === 0 && (
          <p className="text-center text-muted py-12">Belum ada artikel yang dipublikasikan.</p>
        )}

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group relative flex flex-col rounded-3xl border border-border bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-2xl shadow-black/40"
            >
              {/* Cover / placeholder */}
              <div className="h-48 relative overflow-hidden">
                {post.cover_image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-linear-to-br from-accent/10 to-transparent">
                    <div className="absolute inset-0 bg-grid opacity-20" />
                  </div>
                )}
                <div className="absolute bottom-4 left-5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
                  {TYPE_LABELS[post.type] ?? "Blog"}
                  {post.department ? ` · ${post.department}` : ""}
                </div>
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
