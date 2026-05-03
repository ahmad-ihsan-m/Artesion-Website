"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  Plus, Pencil, Trash2, FileText, Newspaper, X, Check, AlertCircle,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/types";

type PostType = "blog" | "news";
type PostStatus = "draft" | "published";

interface FormData {
  title: string;
  excerpt: string;
  content: string;
  cover_image: string;
  type: PostType;
  status: PostStatus;
}

const EMPTY_FORM: FormData = {
  title: "",
  excerpt: "",
  content: "",
  cover_image: "",
  type: "blog",
  status: "draft",
};

export default function PostsPage() {
  const searchParams = useSearchParams();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<"" | PostType>("");
  const [filterStatus, setFilterStatus] = useState<"" | PostStatus>("");

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Delete confirmation
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filterType) params.set("type", filterType);
    if (filterStatus) params.set("status", filterStatus);
    const res = await fetch(`/api/posts?${params}`);
    const data = await res.json();
    if (data.posts) setPosts(data.posts);
    setLoading(false);
  }, [filterType, filterStatus]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Auto-open form if ?action=new is in URL
  useEffect(() => {
    if (searchParams.get("action") === "new") {
      const type = searchParams.get("type") === "news" ? "news" : "blog";
      setForm({ ...EMPTY_FORM, type: type as PostType });
      setShowForm(true);
      setEditingId(null);
    }
  }, [searchParams]);

  function openNew(type: PostType = "blog") {
    setForm({ ...EMPTY_FORM, type });
    setEditingId(null);
    setError("");
    setShowForm(true);
  }

  function openEdit(post: Post) {
    setForm({
      title: post.title,
      excerpt: post.excerpt ?? "",
      content: post.content ?? "",
      cover_image: post.cover_image ?? "",
      type: post.type,
      status: post.status,
    });
    setEditingId(post.id);
    setError("");
    setShowForm(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `/api/posts/${editingId}` : "/api/posts";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.message ?? "Terjadi kesalahan.");
    } else {
      setSuccessMsg(editingId ? "Post berhasil diperbarui." : "Post berhasil dibuat.");
      setTimeout(() => setSuccessMsg(""), 3000);
      setShowForm(false);
      setEditingId(null);
      fetchPosts();
    }
    setSaving(false);
  }

  async function handleDelete() {
    if (!deleteId) return;
    setDeleting(true);
    const res = await fetch(`/api/posts/${deleteId}`, { method: "DELETE" });
    if (res.ok) {
      setSuccessMsg("Post berhasil dihapus.");
      setTimeout(() => setSuccessMsg(""), 3000);
      fetchPosts();
    }
    setDeleteId(null);
    setDeleting(false);
  }

  const displayed = posts;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading font-bold text-2xl text-white">Kelola Posts</h1>
          <p className="text-[#6B7280] text-sm mt-1">Blog dan Berita HIMA IF</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => openNew("blog")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[rgba(114,160,193,0.12)] border border-[rgba(114,160,193,0.2)] text-[#72A0C1] text-sm font-medium hover:bg-[rgba(114,160,193,0.2)] transition-all"
          >
            <Plus size={15} />
            Blog
          </button>
          <button
            onClick={() => openNew("news")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white text-sm font-medium hover:shadow-[0_0_16px_rgba(114,160,193,0.3)] transition-all"
          >
            <Plus size={15} />
            Berita
          </button>
        </div>
      </div>

      {/* Success message */}
      {successMsg && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-6">
          <Check size={16} />
          {successMsg}
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value as "" | PostType)}
          className="px-3 py-2 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm outline-none focus:border-[rgba(114,160,193,0.4)]"
        >
          <option value="">Semua Tipe</option>
          <option value="blog">Blog</option>
          <option value="news">Berita</option>
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as "" | PostStatus)}
          className="px-3 py-2 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm outline-none focus:border-[rgba(114,160,193,0.4)]"
        >
          <option value="">Semua Status</option>
          <option value="published">Dipublikasikan</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {/* Posts table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-6 h-6 border-2 border-[#72A0C1]/20 border-t-[#72A0C1] rounded-full animate-spin" />
          </div>
        ) : displayed.length === 0 ? (
          <div className="text-center py-16">
            <FileText size={40} className="text-[#2d3748] mx-auto mb-3" />
            <p className="text-[#4B5563] text-sm">Belum ada post.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(114,160,193,0.1)]">
                  <th className="text-left px-6 py-4 text-[10px] font-bold text-[#4B5563] uppercase tracking-widest">Judul</th>
                  <th className="text-left px-4 py-4 text-[10px] font-bold text-[#4B5563] uppercase tracking-widest hidden sm:table-cell">Tipe</th>
                  <th className="text-left px-4 py-4 text-[10px] font-bold text-[#4B5563] uppercase tracking-widest hidden md:table-cell">Penulis</th>
                  <th className="text-left px-4 py-4 text-[10px] font-bold text-[#4B5563] uppercase tracking-widest">Status</th>
                  <th className="text-left px-4 py-4 text-[10px] font-bold text-[#4B5563] uppercase tracking-widest hidden lg:table-cell">Tanggal</th>
                  <th className="px-4 py-4" />
                </tr>
              </thead>
              <tbody>
                {displayed.map((post) => (
                  <tr
                    key={post.id}
                    className="border-b border-[rgba(114,160,193,0.06)] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[rgba(114,160,193,0.1)] flex items-center justify-center flex-shrink-0">
                          {post.type === "news" ? (
                            <Newspaper size={14} className="text-[#72A0C1]" />
                          ) : (
                            <FileText size={14} className="text-[#72A0C1]" />
                          )}
                        </div>
                        <span className="text-white text-sm font-medium truncate max-w-[200px]">{post.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden sm:table-cell">
                      <span className="text-xs text-[#6B7280] capitalize">
                        {post.type === "news" ? "Berita" : "Blog"}
                      </span>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <span className="text-xs text-[#6B7280]">{post.author_name}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                          post.status === "published"
                            ? "bg-green-500/10 text-green-400"
                            : "bg-yellow-500/10 text-yellow-400"
                        }`}
                      >
                        {post.status === "published" ? "Publik" : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <span className="text-xs text-[#4B5563]">{formatDate(post.created_at)}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1 justify-end">
                        <button
                          onClick={() => openEdit(post)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-[#72A0C1] hover:bg-[rgba(114,160,193,0.1)] transition-all"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => setDeleteId(post.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-red-400 hover:bg-red-500/10 transition-all"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create/Edit form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-2xl glass-card rounded-2xl border border-[rgba(114,160,193,0.15)] p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-white text-lg">
                {editingId ? "Edit Post" : "Buat Post Baru"}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-white hover:bg-white/10 transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {error && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs mb-5">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">Tipe</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as PostType })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm outline-none focus:border-[rgba(114,160,193,0.4)]"
                  >
                    <option value="blog">Blog</option>
                    <option value="news">Berita</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value as PostStatus })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm outline-none focus:border-[rgba(114,160,193,0.4)]"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Dipublikasikan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">Judul *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Judul artikel..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm placeholder:text-[#4B5563] outline-none focus:border-[rgba(114,160,193,0.4)] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">Ringkasan</label>
                <textarea
                  value={form.excerpt}
                  onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                  placeholder="Ringkasan singkat artikel..."
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm placeholder:text-[#4B5563] outline-none focus:border-[rgba(114,160,193,0.4)] transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">Konten</label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  placeholder="Tulis konten artikel di sini..."
                  rows={8}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm placeholder:text-[#4B5563] outline-none focus:border-[rgba(114,160,193,0.4)] transition-colors resize-y"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5">Cover Image URL</label>
                <input
                  type="url"
                  value={form.cover_image}
                  onChange={(e) => setForm({ ...form, cover_image: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-[rgba(114,160,193,0.15)] text-white text-sm placeholder:text-[#4B5563] outline-none focus:border-[rgba(114,160,193,0.4)] transition-colors"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-3 rounded-xl border border-[rgba(114,160,193,0.2)] text-[#6B7280] text-sm font-medium hover:text-white hover:border-[rgba(114,160,193,0.4)] transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white text-sm font-bold disabled:opacity-50 hover:shadow-[0_0_16px_rgba(114,160,193,0.3)] transition-all"
                >
                  {saving ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Menyimpan...
                    </span>
                  ) : editingId ? "Simpan Perubahan" : "Buat Post"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-sm glass-card rounded-2xl border border-[rgba(114,160,193,0.15)] p-6">
            <h2 className="font-heading font-bold text-white text-lg mb-2">Hapus Post?</h2>
            <p className="text-[#6B7280] text-sm mb-6">
              Post ini akan dihapus permanen dan tidak dapat dikembalikan.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 rounded-xl border border-[rgba(114,160,193,0.2)] text-[#6B7280] text-sm hover:text-white transition-all"
              >
                Batal
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 py-2.5 rounded-xl bg-red-500/90 text-white text-sm font-medium disabled:opacity-50 hover:bg-red-500 transition-all"
              >
                {deleting ? "Menghapus..." : "Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
