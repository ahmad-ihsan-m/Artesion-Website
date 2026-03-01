import Link from "next/link";
import { ArrowRight, Clock, User, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";

// Mock data — will be replaced with Supabase fetch
const posts = [
  {
    id: "1",
    title: "Workshop Web Development: Mengenal Next.js 15 dan App Router",
    excerpt: "HIMA IF mengadakan workshop intensif Next.js yang dihadiri lebih dari 100 peserta dari berbagai angkatan. Simak ringkasan materi dan highlight acaranya.",
    category: "Event",
    author_name: "Tim Redaksi",
    created_at: "2024-11-15",
    slug: "workshop-nextjs-2024",
    cover_image: null,
  },
  {
    id: "2",
    title: "Panduan Lengkap Persiapan Internship di Perusahaan Teknologi",
    excerpt: "Dari menyusun CV yang menonjol hingga menghadapi technical interview, berikut tips komprehensif dari alumni HIMA IF yang sudah berpengalaman.",
    category: "Akademik",
    author_name: "Alumni HIMA IF",
    created_at: "2024-11-10",
    slug: "panduan-internship-tech",
    cover_image: null,
  },
  {
    id: "3",
    title: "HIMA IF Raih Juara 1 Kompetisi UI/UX Nasional 2024",
    excerpt: "Tim mahasiswa Informatika berhasil membawa pulang piala pertama dalam ajang kompetisi desain antarmuka terbesar se-Indonesia.",
    category: "Prestasi",
    author_name: "Tim Humas",
    created_at: "2024-11-05",
    slug: "juara-uiux-nasional-2024",
    cover_image: null,
  },
];

const categoryColors: Record<string, string> = {
  Event: "#72A0C1",
  Akademik: "#9BBFDB",
  Prestasi: "#c0a860",
  Berita: "#72A0C1",
  default: "#72A0C1",
};

export default function LatestBlogSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-block text-xs font-semibold text-[#72A0C1] tracking-widest uppercase mb-3">
              Terbaru
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
              Blog & Berita
            </h2>
          </div>
          <Link
            href="/blog"
            className="flex items-center gap-2 text-sm text-[#72A0C1] hover:text-white font-medium transition-colors group"
          >
            Semua Artikel
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => {
            const color = categoryColors[post.category] ?? categoryColors.default;
            return (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Cover placeholder */}
                <div className="h-40 bg-gradient-to-br from-[rgba(114,160,193,0.08)] to-[rgba(11,14,20,0.5)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-grid opacity-30" />
                  <div
                    className="absolute bottom-3 left-4 px-2.5 py-1 rounded-full text-xs font-semibold"
                    style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}
                  >
                    {post.category}
                  </div>
                  {/* Post number decoration */}
                  <div className="absolute top-4 right-4 font-heading font-black text-5xl text-white/5 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-heading font-semibold text-white text-base leading-snug mb-2 line-clamp-2 group-hover:text-[#72A0C1] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed line-clamp-2 mb-4 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-3 text-xs text-[#4B5563] pt-3 border-t border-[rgba(114,160,193,0.08)]">
                    <span className="flex items-center gap-1">
                      <User size={11} />
                      {post.author_name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {formatDate(post.created_at)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
