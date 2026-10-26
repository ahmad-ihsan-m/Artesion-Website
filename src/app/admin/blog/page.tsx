"use client";

import { useState } from "react";
import { Plus, Edit3, Trash2, Search, Save, ArrowLeft } from "lucide-react";
import { MOCK_POSTS } from "@/lib/mock-data";
import { BlogPost } from "@/types";
import { formatDate, slugify } from "@/lib/utils";

type ViewState = "list" | "editor";

export default function AdminBlogPage() {
  const [view, setView] = useState<ViewState>("list");
  const [posts, setPosts] = useState<BlogPost[]>(MOCK_POSTS);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Partial<BlogPost> | null>(null);

  const filtered = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  function openNew() {
    setEditing({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category: "Berita",
      tags: [],
      published: false,
      author_name: "Admin",
    });
    setView("editor");
  }

  function openEdit(post: BlogPost) {
    setEditing({ ...post });
    setView("editor");
  }

  function handleDelete(id: string) {
    if (confirm("Yakin ingin menghapus artikel ini?")) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
  }

  function handleSave() {
    if (!editing) return;
    if (editing.id) {
      setPosts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...editing } as BlogPost : p)));
    } else {
      const newPost: BlogPost = {
        ...editing,
        id: String(Date.now()),
        slug: slugify(editing.title ?? ""),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        cover_image: null,
        author_avatar: null,
        tags: editing.tags ?? [],
        published: editing.published ?? false,
      } as BlogPost;
      setPosts((prev) => [newPost, ...prev]);
    }
    setView("list");
    setEditing(null);
  }

  if (view === "editor" && editing !== null) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => { setView("list"); setEditing(null); }}
            className="p-2 rounded-lg text-[#6B7280] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-all"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="font-heading font-bold text-xl text-white">
              {editing.id ? "Edit Artikel" : "Artikel Baru"}
            </h1>
            <p className="text-[#6B7280] text-xs mt-0.5">Tulis dan publikasikan konten blog</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          {/* Editor */}
          <div className="space-y-5">
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#9CA3AF] mb-2">Judul Artikel *</label>
                <input
                  type="text"
                  value={editing.title ?? ""}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: slugify(e.target.value) })}
                  placeholder="Masukkan judul artikel..."
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm placeholder:text-[#374151] focus:border-[rgba(114,160,193,0.5)] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#9CA3AF] mb-2">Slug (URL)</label>
                <input
                  type="text"
                  value={editing.slug ?? ""}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  placeholder="url-artikel-anda"
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm placeholder:text-[#374151] focus:border-[rgba(114,160,193,0.5)] outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#9CA3AF] mb-2">Ringkasan</label>
                <textarea
                  value={editing.excerpt ?? ""}
                  onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                  rows={2}
                  placeholder="Deskripsi singkat artikel..."
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm placeholder:text-[#374151] focus:border-[rgba(114,160,193,0.5)] outline-none resize-none"
                />
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <label className="block text-xs font-medium text-[#9CA3AF] mb-2">Konten Artikel *</label>
              <p className="text-[10px] text-[#4B5563] mb-3">Mendukung Markdown: ## Heading, **bold**, *italic*, `code`, &gt; quote</p>
              <textarea
                value={editing.content ?? ""}
                onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                rows={18}
                placeholder="## Pendahuluan&#10;&#10;Tulis konten artikel di sini..."
                className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm placeholder:text-[#374151] focus:border-[rgba(114,160,193,0.5)] outline-none resize-none font-mono leading-relaxed"
              />
            </div>
          </div>

          {/* Sidebar Settings */}
          <div className="space-y-5">
            {/* Publish */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-heading font-semibold text-white text-sm mb-4">Publikasi</h3>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-[#9CA3AF]">Status</span>
                <button
                  onClick={() => setEditing({ ...editing, published: !editing.published })}
                  className={`relative w-11 h-6 rounded-full transition-all ${editing.published ? "bg-[#72A0C1]" : "bg-[#374151]"}`}
                >
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${editing.published ? "left-6" : "left-1"}`} />
                </button>
              </div>
              <p className="text-xs text-[#4B5563] mb-5">
                {editing.published ? "Artikel akan dipublikasikan" : "Artikel tersimpan sebagai draft"}
              </p>
              <button
                onClick={handleSave}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white font-semibold text-sm hover:shadow-[0_0_16px_rgba(114,160,193,0.3)] transition-all"
              >
                <Save size={15} />
                {editing.id ? "Simpan Perubahan" : "Simpan Artikel"}
              </button>
            </div>

            {/* Category */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-heading font-semibold text-white text-sm mb-4">Kategori</h3>
              <select
                value={editing.category ?? "Berita"}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm focus:border-[rgba(114,160,193,0.5)] outline-none"
              >
                {["Berita", "Event", "Akademik", "Prestasi", "Organisasi"].map((c) => (
                  <option key={c} value={c} className="bg-[#111827]">{c}</option>
                ))}
              </select>
            </div>

            {/* Author */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-heading font-semibold text-white text-sm mb-4">Penulis</h3>
              <input
                type="text"
                value={editing.author_name ?? ""}
                onChange={(e) => setEditing({ ...editing, author_name: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm focus:border-[rgba(114,160,193,0.5)] outline-none"
              />
            </div>

            {/* Tags */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-heading font-semibold text-white text-sm mb-4">Tags</h3>
              <input
                type="text"
                placeholder="tag1, tag2, tag3"
                defaultValue={(editing.tags ?? []).join(", ")}
                onChange={(e) => setEditing({ ...editing, tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })}
                className="w-full px-3 py-2.5 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm focus:border-[rgba(114,160,193,0.5)] outline-none"
              />
              <p className="text-[10px] text-[#4B5563] mt-2">Pisahkan dengan koma</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading font-bold text-xl text-white">Kelola Blog</h1>
          <p className="text-[#6B7280] text-xs mt-0.5">{posts.length} artikel total</p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white font-semibold text-sm hover:shadow-[0_0_16px_rgba(114,160,193,0.3)] transition-all"
        >
          <Plus size={15} />
          Artikel Baru
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4B5563]" />
        <input
          type="text"
          placeholder="Cari artikel..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm pl-9 pr-4 py-2.5 rounded-xl bg-[rgba(17,24,37,0.8)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm placeholder:text-[#4B5563] focus:border-[rgba(114,160,193,0.4)] outline-none"
        />
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(114,160,193,0.1)]">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Judul</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#6B7280] uppercase tracking-wider hidden sm:table-cell">Kategori</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#6B7280] uppercase tracking-wider hidden md:table-cell">Tanggal</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Status</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((post) => (
                <tr key={post.id} className="border-b border-[rgba(114,160,193,0.06)] hover:bg-[rgba(114,160,193,0.03)] transition-colors last:border-0">
                  <td className="px-5 py-4 min-w-[200px]">
                    <p className="text-white text-sm font-medium line-clamp-1">{post.title}</p>
                    <p className="text-[#4B5563] text-xs mt-0.5">{post.author_name}</p>
                  </td>
                  <td className="px-5 py-4 hidden sm:table-cell whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-full text-xs bg-[rgba(114,160,193,0.1)] text-[#72A0C1]">{post.category}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-[#6B7280] hidden md:table-cell whitespace-nowrap">{formatDate(post.created_at)}</td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${post.published ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"}`}>
                      {post.published ? "Publik" : "Draft"}
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => openEdit(post)}
                        className="p-2 rounded-lg text-[#6B7280] hover:text-[#72A0C1] hover:bg-[rgba(114,160,193,0.08)] transition-all"
                        title="Edit"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="p-2 rounded-lg text-[#6B7280] hover:text-red-400 hover:bg-red-500/10 transition-all"
                        title="Hapus"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
