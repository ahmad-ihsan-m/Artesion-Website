'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  FileText,
  Filter,
  Plus,
  RefreshCw,
  Sparkles,
  AlertTriangle,
  Building2,
  User,
  Search,
} from 'lucide-react';
import {
  getPostsForBPHReview,
  approvePostByBPH,
  rejectPostByBPH,
  WorkflowPost,
  PostStatus,
} from '@/lib/services/postsWorkflowService';
import { formatDate, stripHtml, isUserBPH } from '@/lib/utils';

export default function BPHApprovalsPage() {
  const [posts, setPosts] = useState<WorkflowPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all' | PostStatus>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Modals state
  const [previewPost, setPreviewPost] = useState<WorkflowPost | null>(null);
  const [rejectModalPost, setRejectModalPost] = useState<WorkflowPost | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Verify authorization
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('hima_user');
      if (stored) {
        try {
          const user = JSON.parse(stored);
          const authorized = isUserBPH(user);
          setIsAuthorized(authorized);
        } catch {
          setIsAuthorized(false);
        }
      } else {
        setIsAuthorized(false);
      }
      setIsCheckingAuth(false);
    }
  }, []);

  async function loadPosts() {
    setLoading(true);
    try {
      const data = await getPostsForBPHReview(activeFilter);
      setPosts(data);
    } catch (err) {
      console.error('Error loading posts:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isAuthorized) {
      loadPosts();
    }
  }, [activeFilter, isAuthorized]);

  async function handleApprove(post: WorkflowPost) {
    setProcessingId(post.id);
    const res = await approvePostByBPH(post.id);
    setProcessingId(null);

    if (res.success) {
      setNotification({
        type: 'success',
        message: `Artikel "${post.title}" berhasil disetujui dan telah tayang publik!`,
      });
      loadPosts();
    } else {
      setNotification({
        type: 'error',
        message: res.error || 'Gagal menyetujui artikel.',
      });
    }
  }

  async function handleConfirmReject() {
    if (!rejectModalPost) return;
    if (!rejectionReason.trim()) {
      alert('Mohon masukkan alasan penolakan artikel.');
      return;
    }

    setProcessingId(rejectModalPost.id);
    const res = await rejectPostByBPH(rejectModalPost.id, rejectionReason.trim());
    setProcessingId(null);
    setRejectModalPost(null);
    setRejectionReason('');

    if (res.success) {
      setNotification({
        type: 'success',
        message: `Artikel "${rejectModalPost.title}" telah ditolak dengan catatan.`,
      });
      loadPosts();
    } else {
      setNotification({
        type: 'error',
        message: res.error || 'Gagal menolak artikel.',
      });
    }
  }

  const filteredPosts = posts.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      (p.division && p.division.toLowerCase().includes(q)) ||
      p.author_name.toLowerCase().includes(q)
    );
  });

  const counts = {
    all: posts.length,
    pending: posts.filter((p) => p.status === 'pending').length,
    approved: posts.filter((p) => p.status === 'approved').length,
    rejected: posts.filter((p) => p.status === 'rejected').length,
  };

  if (isCheckingAuth) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-3 text-foreground">
        <RefreshCw size={28} className="animate-spin text-accent" />
        <p className="text-slate-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wider">Memeriksa otorisasi...</p>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="relative min-h-[75vh] flex items-center justify-center px-4 py-16 text-foreground overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative w-full max-w-2xl mx-auto text-center space-y-8 p-8 sm:p-12 rounded-[36px] bg-slate-50/95 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 backdrop-blur-2xl shadow-xl dark:shadow-2xl dark:shadow-black/80">
          {/* Big Glowing Icon */}
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-[32px] bg-amber-500/15 border-2 border-amber-500/30 flex items-center justify-center mx-auto text-amber-500 dark:text-amber-400 shadow-[0_0_60px_rgba(245,158,11,0.25)] animate-pulse">
            <AlertTriangle size={56} strokeWidth={2.2} />
          </div>

          {/* Heading & Subtitle */}
          <div className="space-y-4">
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight leading-tight">
              Akses Terbatas — Khusus RESTECH😜😜😜
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl mx-auto font-normal">
              Halaman Review & Persetujuan Artikel ini hanya dapat diakses oleh akun <strong>Research & Technology (RESTECH)</strong> dan Master Admin.
            </p>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <Link
              href="/admin/posts"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-accent to-accent-dark text-white font-black text-base sm:text-lg shadow-xl shadow-accent/25 hover:shadow-[0_0_35px_rgba(114,160,193,0.5)] hover:-translate-y-1 active:scale-95 transition-all cursor-pointer"
            >
              <FileText size={22} />
              <span>Kembali ke Kelola Berita</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto text-foreground">
      {/* Toast Notification */}
      {notification && (
        <div
          className={`p-4 rounded-2xl border flex items-center justify-between shadow-xl transition-all ${notification.type === 'success'
            ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
            : 'bg-rose-50 dark:bg-rose-950/80 border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-200'
            }`}
        >
          <div className="flex items-center gap-3">
            {notification.type === 'success' ? (
              <CheckCircle2 className="text-emerald-500 dark:text-emerald-400" size={20} />
            ) : (
              <AlertTriangle className="text-rose-500 dark:text-rose-400" size={20} />
            )}
            <span className="text-sm font-medium">{notification.message}</span>
          </div>
          <button
            onClick={() => setNotification(null)}
            className="text-xs opacity-70 hover:opacity-100 font-bold px-2 py-1 cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-mono font-bold uppercase tracking-wider mb-2">
            <Sparkles size={13} /> Khusus Divisi Research & Technology (RESTECH Approver)
          </div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-slate-900 dark:text-white tracking-tight">
            Review & <span className="gradient-text">Approval Artikel (RESTECH)</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1">
            Kelola verifikasi konten yang diajukan divisi sebelum dipublikasikan ke halaman publik.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => loadPosts()}
            disabled={loading}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            title="Segarkan Data"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
          <Link
            href="/admin/editor"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-accent to-accent-dark text-white font-bold text-xs sm:text-sm shadow-md shadow-accent/20 transition-all cursor-pointer"
          >
            <Plus size={16} />
            Buat Artikel Baru
          </Link>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-slate-200/80 dark:bg-white/5 border border-slate-300 dark:border-white/10 w-full md:w-fit">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeFilter === 'all'
              ? 'bg-accent text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
          >
            Semua
          </button>
          <button
            onClick={() => setActiveFilter('pending')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeFilter === 'pending'
              ? 'bg-amber-500 text-white shadow-sm'
              : 'text-amber-600 dark:text-amber-300 hover:text-amber-700 dark:hover:text-amber-200'
              }`}
          >
            <Clock size={13} />
            Menunggu Review (Pending)
          </button>
          <button
            onClick={() => setActiveFilter('approved')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeFilter === 'approved'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-emerald-600 dark:text-emerald-300 hover:text-emerald-700 dark:hover:text-emerald-200'
              }`}
          >
            <CheckCircle2 size={13} />
            Disetujui (Approved)
          </button>
          <button
            onClick={() => setActiveFilter('rejected')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeFilter === 'rejected'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'text-rose-600 dark:text-rose-300 hover:text-rose-700 dark:hover:text-rose-200'
              }`}
          >
            <XCircle size={13} />
            Ditolak (Rejected)
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari judul, divisi, penulis..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white text-xs placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-accent"
          />
        </div>
      </div>

      {/* Main Table Container */}
      <div className="rounded-[28px] bg-white dark:bg-[#0E1527]/90 border border-slate-200 dark:border-white/10 shadow-lg dark:shadow-2xl overflow-hidden backdrop-blur-xl transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-600 dark:text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                <th className="py-4 px-6">Artikel</th>
                <th className="py-4 px-6">Divisi / Penulis</th>
                <th className="py-4 px-6">Tanggal Pengajuan</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Aksi RESTECH</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-slate-500 dark:text-slate-400">
                    <RefreshCw className="animate-spin mx-auto mb-2 text-accent" size={24} />
                    Memuat daftar artikel...
                  </td>
                </tr>
              ) : filteredPosts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-slate-500 dark:text-slate-400">
                    <FileText className="mx-auto mb-2 text-slate-400 dark:text-slate-500" size={28} />
                    Tidak ada artikel pada kategori ini.
                  </td>
                </tr>
              ) : (
                filteredPosts.map((post) => (
                  <tr
                    key={post.id}
                    className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors group"
                  >
                    {/* Title & Excerpt */}
                    <td className="py-4 px-6 max-w-xs sm:max-w-md">
                      <div className="font-heading font-bold text-slate-900 dark:text-white group-hover:text-accent transition-colors line-clamp-1">
                        {post.title}
                      </div>
                      <div className="text-slate-500 dark:text-slate-400 text-xs line-clamp-1 mt-0.5 font-normal">
                        {stripHtml(post.excerpt || post.content) || 'Tidak ada ringkasan'}
                      </div>
                      {post.rejection_reason && post.status === 'rejected' && (
                        <div className="mt-1 text-[11px] text-rose-600 dark:text-rose-300 font-mono bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/20 px-2 py-0.5 rounded w-fit">
                          Alasan: {post.rejection_reason}
                        </div>
                      )}
                    </td>

                    {/* Division & Author */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-medium">
                        <Building2 size={13} className="text-accent" />
                        <span>{post.division || post.department || 'Umum'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                        <User size={12} />
                        <span>{post.author_name}</span>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-6 whitespace-nowrap text-slate-500 dark:text-slate-400 font-mono text-xs">
                      {formatDate(post.created_at)}
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      {post.status === 'pending' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-300">
                          <Clock size={11} />
                          Pending Review
                        </span>
                      )}
                      {post.status === 'approved' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300">
                          <CheckCircle2 size={11} />
                          Approved (Live)
                        </span>
                      )}
                      {post.status === 'rejected' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-300">
                          <XCircle size={11} />
                          Rejected
                        </span>
                      )}
                    </td>

                    {/* RESTECH Action Buttons */}
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        {/* Preview Button */}
                        <button
                          onClick={() => setPreviewPost(post)}
                          className="p-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 transition-colors cursor-pointer"
                          title="Lihat Pratinjau Artikel"
                        >
                          <Eye size={15} />
                        </button>

                        {/* If Pending, Show Approve & Reject Buttons */}
                        {post.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleApprove(post)}
                              disabled={processingId === post.id}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all hover:scale-105 cursor-pointer"
                            >
                              <CheckCircle2 size={14} />
                              Approve
                            </button>
                            <button
                              onClick={() => {
                                setRejectModalPost(post);
                                setRejectionReason('');
                              }}
                              disabled={processingId === post.id}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all hover:scale-105 cursor-pointer"
                            >
                              <XCircle size={14} />
                              Reject
                            </button>
                          </>
                        )}

                        {/* If Rejected, Allow Re-Approve if revised */}
                        {post.status === 'rejected' && (
                          <button
                            onClick={() => handleApprove(post)}
                            disabled={processingId === post.id}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/80 hover:bg-emerald-500 text-white font-bold text-xs transition-all cursor-pointer"
                          >
                            <CheckCircle2 size={13} />
                            Setujui Ulang
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* =========================================================================
          MODAL 1: PREVIEW ARTIKEL LENGKAP
          ========================================================================= */}
      {previewPost && (
        <div className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-[32px] bg-white dark:bg-[#0E1527] border border-slate-200 dark:border-accent/30 p-6 sm:p-8 space-y-6 shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <span className="text-xs font-mono text-accent font-bold uppercase tracking-wider">
                  Pratinjau Artikel ({previewPost.division || 'Umum'})
                </span>
                <h3 className="font-heading font-black text-xl sm:text-2xl text-slate-900 dark:text-white mt-1">
                  {previewPost.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-2 font-mono">
                  <span>Penulis: {previewPost.author_name}</span>
                  <span>&bull;</span>
                  <span>{formatDate(previewPost.created_at)}</span>
                </div>
              </div>
              <button
                onClick={() => setPreviewPost(null)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Cover Image */}
            {previewPost.image_url || previewPost.cover_image ? (
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewPost.image_url || previewPost.cover_image || ''}
                  alt={previewPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : null}

            {/* Modal Content */}
            <div className="prose dark:prose-invert max-w-none text-slate-800 dark:text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
              {previewPost.content}
            </div>

            {/* Modal Footer Actions */}
            <div className="flex items-center justify-end gap-3 border-t border-slate-200 dark:border-white/10 pt-4">
              <button
                onClick={() => setPreviewPost(null)}
                className="px-5 py-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 font-bold text-xs cursor-pointer"
              >
                Tutup
              </button>
              {previewPost.status === 'pending' && (
                <>
                  <button
                    onClick={() => {
                      const p = previewPost;
                      setPreviewPost(null);
                      setRejectModalPost(p);
                    }}
                    className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs cursor-pointer shadow-md"
                  >
                    Tolak Artikel (Reject)
                  </button>
                  <button
                    onClick={() => {
                      const p = previewPost;
                      setPreviewPost(null);
                      handleApprove(p);
                    }}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer shadow-md"
                  >
                    Setujui & Terbitkan (Approve)
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: CATATAN ALASAN REJECT (RESTECH)
          ========================================================================= */}
      {rejectModalPost && (
        <div className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg rounded-[28px] bg-white dark:bg-[#0E1527] border border-rose-300 dark:border-rose-500/30 p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400">
              <XCircle size={24} />
              <h3 className="font-heading font-black text-lg text-slate-900 dark:text-white">Tolak Pengajuan Artikel</h3>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              Artikel <strong>&ldquo;{rejectModalPost.title}&rdquo;</strong> dari divisi{' '}
              <strong>{rejectModalPost.division}</strong> akan ditolak. Mohon berikan alasan penolakan
              agar penulis dapat memperbaikinya:
            </p>

            <textarea
              rows={4}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Contoh: Format gambar belum sesuai, mohon lengkapi sumber referensi paragraf 2..."
              className="w-full p-3.5 rounded-xl bg-slate-100 dark:bg-black/40 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-rose-500 placeholder-slate-400 dark:placeholder-slate-500"
            />

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  setRejectModalPost(null);
                  setRejectionReason('');
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 font-bold text-xs cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmReject}
                disabled={processingId === rejectModalPost.id}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md cursor-pointer"
              >
                Konfirmasi Tolak (Reject)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
