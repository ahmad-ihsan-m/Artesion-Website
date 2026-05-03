"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FileText, Newspaper, Plus, TrendingUp, ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/types";

interface DashboardUser {
  name: string;
  role: "admin" | "department";
  department: string | null;
}

export default function DashboardPage() {
  const [user, setUser] = useState<DashboardUser | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me").then((r) => r.json()),
      fetch("/api/posts").then((r) => r.json()),
    ]).then(([meData, postsData]) => {
      if (meData.user) setUser(meData.user);
      if (postsData.posts) setPosts(postsData.posts);
    }).finally(() => setLoading(false));
  }, []);

  const blogCount = posts.filter((p) => p.type === "blog").length;
  const newsCount = posts.filter((p) => p.type === "news").length;
  const publishedCount = posts.filter((p) => p.status === "published").length;
  const draftCount = posts.filter((p) => p.status === "draft").length;
  const recentPosts = posts.slice(0, 5);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-[#72A0C1]/20 border-t-[#72A0C1] rounded-full animate-spin" />
      </div>
    );
  }

  const stats = [
    { label: "Total Blog", value: String(blogCount), icon: FileText, color: "#72A0C1" },
    { label: "Total Berita", value: String(newsCount), icon: Newspaper, color: "#9BBFDB" },
    { label: "Dipublikasikan", value: String(publishedCount), icon: TrendingUp, color: "#72A0C1" },
    { label: "Draft", value: String(draftCount), icon: FileText, color: "#9BBFDB" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl text-white">
          Selamat datang, {user?.name ?? "—"}
        </h1>
        <p className="text-[#6B7280] text-sm mt-1">
          {user?.role === "department" && user.department
            ? `Departemen ${user.department}`
            : "Admin Panel HIMA IF"}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="glass-card rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 rounded-2xl" style={{ background: `${color}06` }} />
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${color}18`, border: `1px solid ${color}30` }}
              >
                <Icon size={16} style={{ color }} />
              </div>
              <TrendingUp size={12} className="text-[#4B5563]" />
            </div>
            <p className="font-heading font-bold text-2xl text-white">{value}</p>
            <p className="text-[#6B7280] text-xs mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        <Link
          href="/admin/posts?action=new&type=blog"
          className="glass-card rounded-2xl p-5 flex items-center gap-4 group hover:-translate-y-0.5 transition-all"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center shadow-[0_0_16px_rgba(114,160,193,0.3)] group-hover:shadow-[0_0_24px_rgba(114,160,193,0.4)] transition-all">
            <Plus size={20} className="text-white" />
          </div>
          <div>
            <p className="font-heading font-semibold text-white">Tulis Blog Baru</p>
            <p className="text-[#6B7280] text-xs mt-0.5">Buat artikel blog untuk website</p>
          </div>
          <ArrowUpRight size={16} className="ml-auto text-[#4B5563] group-hover:text-[#72A0C1] transition-colors" />
        </Link>

        <Link
          href="/admin/posts?action=new&type=news"
          className="glass-card rounded-2xl p-5 flex items-center gap-4 group hover:-translate-y-0.5 transition-all"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4a7fa5] to-[#72A0C1] flex items-center justify-center shadow-[0_0_16px_rgba(114,160,193,0.3)] group-hover:shadow-[0_0_24px_rgba(114,160,193,0.4)] transition-all">
            <Newspaper size={20} className="text-white" />
          </div>
          <div>
            <p className="font-heading font-semibold text-white">Tulis Berita Baru</p>
            <p className="text-[#6B7280] text-xs mt-0.5">Publikasikan berita departemen</p>
          </div>
          <ArrowUpRight size={16} className="ml-auto text-[#4B5563] group-hover:text-[#72A0C1] transition-colors" />
        </Link>
      </div>

      {/* Recent posts */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-heading font-semibold text-white">Post Terbaru</h2>
          <Link
            href="/admin/posts"
            className="text-xs text-[#72A0C1] hover:text-white transition-colors flex items-center gap-1"
          >
            Lihat Semua <ArrowUpRight size={11} />
          </Link>
        </div>

        {recentPosts.length === 0 ? (
          <p className="text-[#4B5563] text-sm text-center py-8">Belum ada post. Mulai tulis sekarang!</p>
        ) : (
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="flex items-start gap-3 pb-4 border-b border-[rgba(114,160,193,0.08)] last:border-0 last:pb-0"
              >
                <div className="w-8 h-8 rounded-lg bg-[rgba(114,160,193,0.1)] flex items-center justify-center flex-shrink-0">
                  {post.type === "news" ? (
                    <Newspaper size={14} className="text-[#72A0C1]" />
                  ) : (
                    <FileText size={14} className="text-[#72A0C1]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate leading-snug">{post.title}</p>
                  <p className="text-[#4B5563] text-xs mt-1">
                    {formatDate(post.created_at)} · {post.type === "news" ? "Berita" : "Blog"}
                    {post.department ? ` · ${post.department}` : ""}
                  </p>
                </div>
                <span
                  className={`text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${
                    post.status === "published"
                      ? "bg-green-500/10 text-green-400"
                      : "bg-yellow-500/10 text-yellow-400"
                  }`}
                >
                  {post.status === "published" ? "Publik" : "Draft"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
