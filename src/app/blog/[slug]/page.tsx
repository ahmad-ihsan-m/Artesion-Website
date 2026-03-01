import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, User, Tag, Calendar } from "lucide-react";
import { MOCK_POSTS } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = MOCK_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export async function generateStaticParams() {
  return MOCK_POSTS.map((post) => ({ slug: post.slug }));
}

const categoryColors: Record<string, string> = {
  Event: "#72A0C1",
  Akademik: "#9BBFDB",
  Prestasi: "#c0a860",
  Berita: "#72A0C1",
  default: "#72A0C1",
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = MOCK_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const color = categoryColors[post.category] ?? categoryColors.default;
  const related = MOCK_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <div className="relative h-64 sm:h-80 bg-gradient-to-b from-[rgba(114,160,193,0.08)] to-[#0B0E14] border-b border-[rgba(114,160,193,0.1)]">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-10 w-full">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#72A0C1] mb-4 transition-colors"
            >
              <ArrowLeft size={15} />
              Kembali ke Blog
            </Link>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}
              >
                {post.category}
              </span>
            </div>
            <h1 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight max-w-3xl">
              {post.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-[1fr_280px] gap-10">
          {/* Main */}
          <article>
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-[#6B7280] mb-8 pb-6 border-b border-[rgba(114,160,193,0.1)]">
              <span className="flex items-center gap-1.5">
                <User size={14} className="text-[#72A0C1]" />
                {post.author_name}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={14} className="text-[#72A0C1]" />
                {formatDate(post.created_at)}
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                <Tag size={14} className="text-[#72A0C1]" />
                {post.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded text-xs bg-[rgba(114,160,193,0.08)] text-[#72A0C1] border border-[rgba(114,160,193,0.15)]">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Excerpt */}
            <p className="text-[#D1D5DB] text-lg leading-relaxed italic mb-8 border-l-2 border-[#72A0C1] pl-5">
              {post.excerpt}
            </p>

            {/* Content */}
            <div
              className="prose-hima"
              dangerouslySetInnerHTML={{
                __html: post.content
                  .replace(/^## (.+)$/gm, '<h2>$1</h2>')
                  .replace(/^### (.+)$/gm, '<h3>$1</h3>')
                  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                  .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
                  .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
                  .replace(/^- (.+)$/gm, '<li>$1</li>')
                  .replace(/\n\n/g, '</p><p>')
                  .replace(/^(?!<[h|b|l])/gm, '')
              }}
            />
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Author */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-heading font-semibold text-white text-sm mb-4">Penulis</h3>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center text-white text-xs font-bold">
                  {post.author_name.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{post.author_name}</p>
                  <p className="text-[#6B7280] text-xs">HIMA IF Member</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-heading font-semibold text-white text-sm mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs bg-[rgba(114,160,193,0.08)] text-[#72A0C1] border border-[rgba(114,160,193,0.15)]">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Related */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-heading font-semibold text-white text-sm mb-4">Artikel Terkait</h3>
              <div className="space-y-4">
                {related.map((r) => (
                  <Link key={r.id} href={`/blog/${r.slug}`} className="block group">
                    <p className="text-sm text-[#9CA3AF] group-hover:text-[#72A0C1] transition-colors line-clamp-2 leading-snug">
                      {r.title}
                    </p>
                    <p className="text-xs text-[#4B5563] mt-1">{formatDate(r.created_at)}</p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
