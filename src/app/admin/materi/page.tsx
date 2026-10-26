"use client";

import { useState, useRef } from "react";
import { Upload, Plus, Trash2, Search, FileText, File, Presentation, ArrowLeft, Save, X, Download } from "lucide-react";
import { MOCK_MATERI } from "@/lib/mock-data";
import { Materi } from "@/types";

type ViewState = "list" | "upload";
type FileType = "pdf" | "ppt" | "doc" | "other";

const fileTypeIcon: Record<FileType, typeof File> = {
  pdf: FileText,
  ppt: Presentation,
  doc: File,
  other: File,
};

const fileTypeColor: Record<FileType, string> = {
  pdf: "#ef4444",
  ppt: "#f97316",
  doc: "#3b82f6",
  other: "#72A0C1",
};

const departments = ["Akademik", "Organisasi", "Riset & Teknologi", "PSDM", "Humas"];
const categories = ["Algoritma & Struktur Data", "Basis Data", "Sistem Operasi", "Tools & Development", "Administrasi", "Laporan Resmi", "Umum"];

export default function AdminMateriPage() {
  const [view, setView] = useState<ViewState>("list");
  const [materiList, setMateriList] = useState<Materi[]>(MOCK_MATERI);
  const [search, setSearch] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    department: "Akademik",
    category: "Umum",
    file_type: "pdf" as FileType,
    file_size: "",
    uploader_name: "Admin",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const filtered = materiList.filter(
    (m) =>
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.department.toLowerCase().includes(search.toLowerCase())
  );

  function handleFileSelect(file: File) {
    setSelectedFile(file);
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "other";
    const type: FileType = (["pdf", "ppt", "doc"].includes(ext) ? ext : "other") as FileType;
    const sizeKB = file.size / 1024;
    const sizeStr = sizeKB < 1024 ? `${sizeKB.toFixed(0)} KB` : `${(sizeKB / 1024).toFixed(1)} MB`;
    setForm((prev) => ({
      ...prev,
      title: prev.title || file.name.replace(/\.[^/.]+$/, ""),
      file_type: type,
      file_size: sizeStr,
    }));
  }

  function handleSave() {
    if (!form.title || !selectedFile) return;
    const newMateri: Materi = {
      ...form,
      id: String(Date.now()),
      file_url: URL.createObjectURL(selectedFile),
      download_count: 0,
      created_at: new Date().toISOString(),
    };
    setMateriList((prev) => [newMateri, ...prev]);
    setView("list");
    setForm({ title: "", description: "", department: "Akademik", category: "Umum", file_type: "pdf", file_size: "", uploader_name: "Admin" });
    setSelectedFile(null);
  }

  function handleDelete(id: string) {
    if (confirm("Yakin ingin menghapus materi ini?")) {
      setMateriList((prev) => prev.filter((m) => m.id !== id));
    }
  }

  if (view === "upload") {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => setView("list")} className="p-2 rounded-lg text-[#6B7280] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-all">
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="font-heading font-bold text-xl text-white">Unggah Materi</h1>
            <p className="text-[#6B7280] text-xs mt-0.5">Upload dokumen untuk anggota HIMA IF</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          {/* Upload area + form */}
          <div className="space-y-5">
            {/* Dropzone */}
            <div
              className={`glass-card rounded-2xl border-2 border-dashed p-10 text-center cursor-pointer transition-all ${dragOver ? "border-[#72A0C1] bg-[rgba(114,160,193,0.08)]" : "border-[rgba(114,160,193,0.2)] hover:border-[rgba(114,160,193,0.4)]"}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const file = e.dataTransfer.files[0];
                if (file) handleFileSelect(file);
              }}
              onClick={() => fileRef.current?.click()}
            >
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.ppt,.pptx,.doc,.docx"
                className="hidden"
                onChange={(e) => { if (e.target.files?.[0]) handleFileSelect(e.target.files[0]); }}
              />
              {selectedFile ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-[rgba(114,160,193,0.1)] border border-[rgba(114,160,193,0.2)] flex items-center justify-center">
                    <FileText size={24} className="text-[#72A0C1]" />
                  </div>
                  <p className="font-semibold text-white">{selectedFile.name}</p>
                  <p className="text-sm text-[#6B7280]">{form.file_size}</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedFile(null); setForm((p) => ({ ...p, file_size: "" })); }}
                    className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 mt-1"
                  >
                    <X size={12} /> Hapus file
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 rounded-2xl bg-[rgba(114,160,193,0.06)] border border-[rgba(114,160,193,0.15)] flex items-center justify-center mx-auto mb-4">
                    <Upload size={28} className="text-[#72A0C1]" />
                  </div>
                  <p className="text-white font-semibold mb-1">Drag & drop file di sini</p>
                  <p className="text-[#6B7280] text-sm">atau klik untuk memilih file</p>
                  <p className="text-[#4B5563] text-xs mt-2">PDF, PPT, PPTX, DOC, DOCX — Maks. 50 MB</p>
                </>
              )}
            </div>

            {/* Form */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#9CA3AF] mb-2">Judul Materi *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Nama materi atau dokumen"
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm placeholder:text-[#374151] focus:border-[rgba(114,160,193,0.5)] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#9CA3AF] mb-2">Deskripsi</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  placeholder="Jelaskan isi dokumen ini..."
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm placeholder:text-[#374151] focus:border-[rgba(114,160,193,0.5)] outline-none resize-none"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#9CA3AF] mb-2">Departemen</label>
                  <select
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm focus:border-[rgba(114,160,193,0.5)] outline-none"
                  >
                    {departments.map((d) => <option key={d} value={d} className="bg-[#111827]">{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#9CA3AF] mb-2">Kategori</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm focus:border-[rgba(114,160,193,0.5)] outline-none"
                  >
                    {categories.map((c) => <option key={c} value={c} className="bg-[#111827]">{c}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="glass-card rounded-2xl p-5 h-fit">
            <h3 className="font-heading font-semibold text-white text-sm mb-4">Detail Upload</h3>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">File</span>
                <span className="text-white text-xs">{selectedFile?.name ?? "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Ukuran</span>
                <span className="text-white">{form.file_size || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Tipe</span>
                <span className="text-[#72A0C1] uppercase font-bold text-xs">{form.file_type}</span>
              </div>
            </div>
            <button
              onClick={handleSave}
              disabled={!form.title || !selectedFile}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-[0_0_16px_rgba(114,160,193,0.3)] transition-all"
            >
              <Save size={15} />
              Simpan & Publikasikan
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading font-bold text-xl text-white">Kelola Materi</h1>
          <p className="text-[#6B7280] text-xs mt-0.5">{materiList.length} materi total</p>
        </div>
        <button
          onClick={() => setView("upload")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white font-semibold text-sm hover:shadow-[0_0_16px_rgba(114,160,193,0.3)] transition-all"
        >
          <Plus size={15} />
          Unggah Materi
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4B5563]" />
        <input
          type="text"
          placeholder="Cari materi..."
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
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#6B7280] uppercase">Materi</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#6B7280] uppercase hidden sm:table-cell">Departemen</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#6B7280] uppercase hidden md:table-cell">Unduhan</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-[#6B7280] uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => {
                const Icon = fileTypeIcon[m.file_type] ?? fileTypeIcon.other;
                const color = fileTypeColor[m.file_type] ?? fileTypeColor.other;
                return (
                  <tr key={m.id} className="border-b border-[rgba(114,160,193,0.06)] hover:bg-[rgba(114,160,193,0.02)] transition-colors last:border-0">
                    <td className="px-5 py-4 min-w-[200px]">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                          <Icon size={14} style={{ color }} />
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium line-clamp-1">{m.title}</p>
                          <p className="text-[#4B5563] text-xs">{m.file_size} · {m.file_type.toUpperCase()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-full text-xs bg-[rgba(114,160,193,0.1)] text-[#72A0C1]">{m.department}</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#6B7280] hidden md:table-cell whitespace-nowrap">
                      <span className="flex items-center gap-1"><Download size={12} />{m.download_count}x</span>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleDelete(m.id)}
                          className="p-2 rounded-lg text-[#6B7280] hover:text-red-400 hover:bg-red-500/10 transition-all"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
