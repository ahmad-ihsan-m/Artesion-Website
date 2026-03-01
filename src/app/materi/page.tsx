"use client";

import { useState } from "react";
import { Download, FileText, File, Presentation, Search, Filter } from "lucide-react";
import { MOCK_MATERI } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

const departments = ["Semua", "Akademik", "Organisasi", "Riset & Teknologi"];
const fileTypeIcon = {
  pdf: FileText,
  ppt: Presentation,
  doc: File,
  other: File,
};
const fileTypeColor = {
  pdf: "#ef4444",
  ppt: "#f97316",
  doc: "#3b82f6",
  other: "#72A0C1",
};

export default function MateriPage() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("Semua");

  const filtered = MOCK_MATERI.filter((m) => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase());
    const matchDept = dept === "Semua" || m.department === dept;
    return matchSearch && matchDept;
  });

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="relative py-16 border-b border-[rgba(114,160,193,0.1)]">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold text-[#72A0C1] tracking-widest uppercase mb-3">
            Sumber Belajar
          </span>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white mb-4">
            Perpustakaan Materi
          </h1>
          <p className="text-[#9CA3AF] max-w-xl mx-auto">
            Akses materi kuliah, catatan, dan dokumen organisasi HIMA IF yang bisa diunduh secara gratis.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="text"
              placeholder="Cari materi atau kategori..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[rgba(17,24,37,0.8)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm placeholder:text-[#4B5563] focus:border-[rgba(114,160,193,0.4)] outline-none transition-all"
            />
          </div>

          {/* Department filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={14} className="text-[#6B7280]" />
            {departments.map((d) => (
              <button
                key={d}
                onClick={() => setDept(d)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  dept === d
                    ? "bg-[#72A0C1] text-white"
                    : "border border-[rgba(114,160,193,0.15)] text-[#6B7280] hover:text-[#72A0C1] hover:border-[rgba(114,160,193,0.35)]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-2 mb-6 text-sm text-[#6B7280]">
          <span>Menampilkan</span>
          <span className="text-[#72A0C1] font-semibold">{filtered.length}</span>
          <span>dari {MOCK_MATERI.length} materi</span>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-16 text-center">
            <p className="text-[#6B7280] text-sm">Tidak ada materi yang ditemukan.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((materi) => {
              const Icon = fileTypeIcon[materi.file_type] ?? fileTypeIcon.other;
              const color = fileTypeColor[materi.file_type] ?? fileTypeColor.other;
              return (
                <div key={materi.id} className="glass-card rounded-2xl p-5 flex flex-col group hover:-translate-y-1 transition-all duration-300">
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}18`, border: `1px solid ${color}33` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded"
                          style={{ background: `${color}22`, color }}
                        >
                          {materi.file_type}
                        </span>
                        <span className="text-[10px] text-[#4B5563]">{materi.file_size}</span>
                      </div>
                      <h3 className="font-heading font-semibold text-white text-sm leading-snug line-clamp-2 group-hover:text-[#72A0C1] transition-colors">
                        {materi.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[#6B7280] text-xs leading-relaxed mb-4 line-clamp-2 flex-1">
                    {materi.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    <span className="px-2 py-0.5 rounded text-[10px] bg-[rgba(114,160,193,0.08)] text-[#72A0C1] border border-[rgba(114,160,193,0.15)]">
                      {materi.department}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-[rgba(114,160,193,0.05)] text-[#6B7280] border border-[rgba(114,160,193,0.08)]">
                      {materi.category}
                    </span>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-[rgba(114,160,193,0.08)]">
                    <div>
                      <p className="text-[10px] text-[#4B5563]">{materi.uploader_name}</p>
                      <p className="text-[10px] text-[#4B5563]">{formatDate(materi.created_at)}</p>
                    </div>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[rgba(114,160,193,0.1)] border border-[rgba(114,160,193,0.2)] text-[#72A0C1] text-xs font-medium hover:bg-[rgba(114,160,193,0.2)] hover:shadow-[0_0_12px_rgba(114,160,193,0.2)] transition-all">
                      <Download size={12} />
                      Unduh
                      <span className="text-[#4B5563]">({materi.download_count})</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
