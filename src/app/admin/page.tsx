import { FileText, Upload, Download, Eye, ArrowUpRight, TrendingUp, Users, Plus } from "lucide-react";
import Link from "next/link";
import { MOCK_POSTS, MOCK_MATERI } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

const stats = [
  { label: "Total Artikel", value: "24", icon: FileText, change: "+3 bulan ini", color: "#72A0C1" },
  { label: "Total Materi", value: "18", icon: Upload, change: "+2 bulan ini", color: "#9BBFDB" },
  { label: "Total Unduhan", value: "1.5K", icon: Download, change: "+120 minggu ini", color: "#72A0C1" },
  { label: "Pengunjung", value: "3.2K", icon: Eye, change: "+8% bulan ini", color: "#9BBFDB" },
];

export default function AdminDashboard() {
  const recentPosts = MOCK_POSTS.slice(0, 3);
  const recentMateri = MOCK_MATERI.slice(0, 3);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl text-white">Dashboard</h1>
        <p className="text-[#6B7280] text-sm mt-1">Selamat datang kembali di panel admin HIMA IF.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, change, color }) => (
          <div key={label} className="glass-card rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 rounded-2xl" style={{ background: `${color}06` }} />
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                <Icon size={16} style={{ color }} />
              </div>
              <TrendingUp size={12} className="text-[#4B5563]" />
            </div>
            <p className="font-heading font-bold text-2xl text-white">{value}</p>
            <p className="text-[#6B7280] text-xs mt-0.5">{label}</p>
            <p className="text-[10px] mt-2" style={{ color }}>{change}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        <Link
          href="/admin/blog?action=new"
          className="glass-card rounded-2xl p-5 flex items-center gap-4 group hover:-translate-y-0.5 transition-all"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center shadow-[0_0_16px_rgba(114,160,193,0.3)] group-hover:shadow-[0_0_24px_rgba(114,160,193,0.4)] transition-all">
            <Plus size={20} className="text-white" />
          </div>
          <div>
            <p className="font-heading font-semibold text-white">Tulis Artikel Baru</p>
            <p className="text-[#6B7280] text-xs mt-0.5">Buat dan publikasikan artikel blog</p>
          </div>
          <ArrowUpRight size={16} className="ml-auto text-[#4B5563] group-hover:text-[#72A0C1] transition-colors" />
        </Link>

        <Link
          href="/admin/materi?action=upload"
          className="glass-card rounded-2xl p-5 flex items-center gap-4 group hover:-translate-y-0.5 transition-all"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4a7fa5] to-[#72A0C1] flex items-center justify-center shadow-[0_0_16px_rgba(114,160,193,0.3)] group-hover:shadow-[0_0_24px_rgba(114,160,193,0.4)] transition-all">
            <Upload size={20} className="text-white" />
          </div>
          <div>
            <p className="font-heading font-semibold text-white">Unggah Materi</p>
            <p className="text-[#6B7280] text-xs mt-0.5">Upload dokumen PDF, PPT, atau DOC</p>
          </div>
          <ArrowUpRight size={16} className="ml-auto text-[#4B5563] group-hover:text-[#72A0C1] transition-colors" />
        </Link>
      </div>

      {/* Recent content */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-heading font-semibold text-white">Artikel Terbaru</h2>
            <Link href="/admin/blog" className="text-xs text-[#72A0C1] hover:text-white transition-colors flex items-center gap-1">
              Lihat Semua <ArrowUpRight size={11} />
            </Link>
          </div>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div key={post.id} className="flex items-start gap-3 pb-4 border-b border-[rgba(114,160,193,0.08)] last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-lg bg-[rgba(114,160,193,0.1)] flex items-center justify-center flex-shrink-0">
                  <FileText size={14} className="text-[#72A0C1]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate leading-snug">{post.title}</p>
                  <p className="text-[#4B5563] text-xs mt-1">{formatDate(post.created_at)} · {post.category}</p>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${post.published ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"}`}>
                  {post.published ? "Publik" : "Draft"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Materi */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-heading font-semibold text-white">Materi Terbaru</h2>
            <Link href="/admin/materi" className="text-xs text-[#72A0C1] hover:text-white transition-colors flex items-center gap-1">
              Lihat Semua <ArrowUpRight size={11} />
            </Link>
          </div>
          <div className="space-y-4">
            {recentMateri.map((m) => (
              <div key={m.id} className="flex items-start gap-3 pb-4 border-b border-[rgba(114,160,193,0.08)] last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-lg bg-[rgba(114,160,193,0.1)] flex items-center justify-center flex-shrink-0">
                  <Upload size={14} className="text-[#72A0C1]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate leading-snug">{m.title}</p>
                  <p className="text-[#4B5563] text-xs mt-1">{m.file_size} · {m.file_type.toUpperCase()} · {m.download_count} unduhan</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
