import { Metadata } from "next";
import Link from "next/link";
import { Clock, User, Search, Tag } from "lucide-react";
import { MOCK_POSTS } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog & Berita",
  description: "Artikel, berita, dan informasi terkini dari HIMA IF Telkom University",
};

const categories = ["Semua", "Event", "Akademik", "Prestasi", "Berita", "Organisasi"];

const categoryColors: Record<string, string> = {
  Event: "#72A0C1",
  Akademik: "#9BBFDB",
  Prestasi: "#c0a860",
  Berita: "#72A0C1",
  Organisasi: "#9BBFDB",
  default: "#72A0C1",
};

export default function BlogPage() {
  const posts = MOCK_POSTS;
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="relative py-16 border-b border-[rgba(114,160,193,0.1)]">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold text-[#72A0C1] tracking-widest uppercase mb-3">
            Konten & Informasi
          </span>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white mb-4">
            Blog & Berita
          </h1>
          <p className="text-[#9CA3AF] max-w-xl mx-auto">
            Artikel, berita kegiatan, dan informasi terkini dari HIMA IF Telkom University.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                cat === "Semua"
                  ? "bg-[#72A0C1] text-white"
                  : "border border-[rgba(114,160,193,0.2)] text-[#6B7280] hover:text-[#72A0C1] hover:border-[rgba(114,160,193,0.4)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="glass-card rounded-3xl overflow-hidden flex flex-col lg:flex-row mb-10 group hover:-translate-y-1 transition-all duration-300"
          >
            {/* Cover */}
            <div className="lg:w-2/5 h-52 lg:h-auto bg-gradient-to-br from-[rgba(114,160,193,0.1)] to-[rgba(11,14,20,0.8)] relative flex-shrink-0">
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-heading font-black text-8xl text-white/5 select-none">01</span>
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-[rgba(114,160,193,0.2)] text-[#72A0C1] border border-[rgba(114,160,193,0.3)]">
                Featured
              </div>
            </div>
            {/* Content */}
            <div className="p-8 flex flex-col justify-center flex-1">
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: `${categoryColors[featured.category] ?? categoryColors.default}22`,
                    color: categoryColors[featured.category] ?? categoryColors.default,
                    border: `1px solid ${categoryColors[featured.category] ?? categoryColors.default}44`,
                  }}
                >
                  {featured.category}
                </span>
              </div>
              <h2 className="font-heading font-bold text-2xl text-white mb-3 group-hover:text-[#72A0C1] transition-colors leading-snug">
                {featured.title}
              </h2>
              <p className="text-[#9CA3AF] leading-relaxed mb-6 line-clamp-3">{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-[#4B5563]">
                <span className="flex items-center gap-1.5">
                  <User size={13} className="text-[#72A0C1]" />
                  {featured.author_name}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={13} className="text-[#72A0C1]" />
                  {formatDate(featured.created_at)}
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Post Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => {
            const color = categoryColors[post.category] ?? categoryColors.default;
            return (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="h-40 bg-gradient-to-br from-[rgba(114,160,193,0.06)] to-[rgba(11,14,20,0.5)] relative">
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <div className="absolute top-3 left-4 px-2.5 py-1 rounded-full text-xs font-semibold"
                    style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}>
                    {post.category}
                  </div>
                  <div className="absolute top-3 right-4 font-heading font-black text-4xl text-white/5 select-none">
                    {String(i + 2).padStart(2, "0")}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-heading font-semibold text-white text-base leading-snug mb-2 line-clamp-2 group-hover:text-[#72A0C1] transition-colors flex-1">
                    {post.title}
                  </h3>
                  <p className="text-[#6B7280] text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-[#4B5563] pt-3 border-t border-[rgba(114,160,193,0.08)]">
                    <span className="flex items-center gap-1"><User size={11} />{post.author_name}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{formatDate(post.created_at)}</span>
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
