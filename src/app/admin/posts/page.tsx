'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Plus,
  Pencil,
  Trash2,
  Image as ImageIcon,
  X,
  Check,
  AlertCircle,
  Search,
  Upload,
  Calendar,
  FileText,
  Loader2,
  RefreshCw,
  Clock,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { formatDate, stripHtml, isUserBPH } from '@/lib/utils';

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  image_url: string | null;
  division?: string | null;
  author_name?: string | null;
  status?: 'pending' | 'approved' | 'rejected';
  rejection_reason?: string | null;
  created_at: string;
}

// Initial empty state for news list
const INITIAL_NEWS: NewsItem[] = [];

interface FormData {
  title: string;
  content: string;
  image_url: string;
}

const EMPTY_FORM: FormData = {
  title: '',
  content: '',
  image_url: '',
};

function NewsCrudContent() {
  const [newsList, setNewsList] = useState<NewsItem[]>(INITIAL_NEWS);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Modal & Form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NewsItem | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  // Status feedback
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load current user from sessionStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('hima_user');
      if (stored) {
        try {
          setCurrentUser(JSON.parse(stored));
        } catch {}
      }
    }
  }, []);

  // 1. READ: Fetch all news from Supabase
  const refreshNews = async () => {
    setLoading(true);
    setError('');

    if (isSupabaseConfigured()) {
      try {
        const { data, error: fetchError } = await supabase
          .from('news')
          .select('id, title, content, image_url, division, author_name, status, rejection_reason, created_at')
          .order('created_at', { ascending: false });

        if (fetchError) {
          console.error('Error fetching news:', fetchError);
        } else if (data && data.length > 0) {
          setNewsList(data as NewsItem[]);
        }
      } catch (err) {
        console.error('Fetch error:', err);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      if (isSupabaseConfigured()) {
        try {
          const { data, error: fetchError } = await supabase
            .from('news')
            .select('id, title, content, image_url, division, author_name, status, rejection_reason, created_at')
            .order('created_at', { ascending: false });

          if (!fetchError && data && data.length > 0 && isMounted) {
            setNewsList(data as NewsItem[]);
          }
        } catch (err) {
          console.error('Fetch error:', err);
        }
      }
      if (isMounted) {
        setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  // 2. FORM ACTIONS: Open Create / Edit Modal
  const handleOpenCreate = () => {
    setEditingItem(null);
    setForm(EMPTY_FORM);
    setSelectedFile(null);
    setPreviewUrl('');
    setError('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setForm(EMPTY_FORM);
    setSelectedFile(null);
    setPreviewUrl('');
    setError('');
  };

  // Handle File Change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Ukuran file gambar maksimal 5MB.');
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError('');
    }
  };

  // 3. CREATE & UPDATE: Upload Image & Save to Supabase
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      setError('Judul dan isi konten berita wajib diisi.');
      return;
    }

    setSaving(true);
    setError('');

    let finalImageUrl = form.image_url;

    try {
      // Step A: Upload image to Supabase Storage if a new file is chosen
      if (selectedFile && isSupabaseConfigured()) {
        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
        const filePath = `news/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('news-images')
          .upload(filePath, selectedFile, {
            cacheControl: '3600',
            upsert: false,
          });

        if (uploadError) {
          console.error('Storage upload error:', uploadError);
          // If storage bucket is not created, show notice but continue with fallback preview
          setError(`Gagal mengunggah gambar ke Storage: ${uploadError.message}. Pastikan bucket 'news-images' sudah dibuat dan public.`);
          setSaving(false);
          return;
        }

        // Get public URL
        const { data: publicUrlData } = supabase.storage
          .from('news-images')
          .getPublicUrl(filePath);

        finalImageUrl = publicUrlData.publicUrl;
      } else if (selectedFile && !isSupabaseConfigured()) {
        finalImageUrl = previewUrl || '/sora_pake_nama.png';
      }

      // Determine logged-in user and permissions
      let currentUser: any = null;
      if (typeof window !== 'undefined') {
        const stored = sessionStorage.getItem('hima_user');
        if (stored) {
          try {
            currentUser = JSON.parse(stored);
          } catch {}
        }
      }

      const isBPHOrAdmin = isUserBPH(currentUser);

      const initialStatus: 'pending' | 'approved' | 'rejected' = isBPHOrAdmin ? 'approved' : 'pending';
      const finalDivision = currentUser?.department || currentUser?.name || 'Umum';
      const finalAuthor = currentUser?.name || 'Penulis';

      // Step B: Insert or Update in Supabase Database
      if (isSupabaseConfigured()) {
        if (editingItem) {
          // UPDATE
          const { error: updateError } = await supabase
            .from('news')
            .update({
              title: form.title.trim(),
              content: form.content.trim(),
              image_url: finalImageUrl,
              division: finalDivision,
              author_name: finalAuthor,
              status: initialStatus,
            })
            .eq('id', editingItem.id);

          if (updateError) throw updateError;
        } else {
          // CREATE
          const { data: insertedNews, error: insertError } = await supabase
            .from('news')
            .insert([
              {
                title: form.title.trim(),
                content: form.content.trim(),
                image_url: finalImageUrl,
                division: finalDivision,
                author_name: finalAuthor,
                status: initialStatus,
              },
            ])
            .select()
            .single();

          if (insertError) throw insertError;

          // Also sync to 'posts' table for BPH review dashboard
          try {
            const slug = form.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);
            await supabase.from('posts').insert([
              {
                id: insertedNews?.id || undefined,
                title: form.title.trim(),
                slug: slug,
                content: form.content.trim(),
                image_url: finalImageUrl,
                cover_image: finalImageUrl,
                division: finalDivision,
                author_name: finalAuthor,
                status: initialStatus,
              },
            ]);
          } catch (syncErr) {
            console.warn('Sync to posts table error:', syncErr);
          }
        }

        // Refresh list from database
        await refreshNews();
      } else {
        // Local state fallback update
        if (editingItem) {
          setNewsList((prev) =>
            prev.map((item) =>
              item.id === editingItem.id
                ? {
                    ...item,
                    title: form.title.trim(),
                    content: form.content.trim(),
                    image_url: finalImageUrl,
                    division: finalDivision,
                    author_name: finalAuthor,
                    status: initialStatus,
                  }
                : item
            )
          );
        } else {
          const newItem: NewsItem = {
            id: Date.now().toString(),
            title: form.title.trim(),
            content: form.content.trim(),
            image_url: finalImageUrl,
            division: finalDivision,
            author_name: finalAuthor,
            status: initialStatus,
            created_at: new Date().toISOString(),
          };
          setNewsList((prev) => [newItem, ...prev]);
        }
      }

      setSuccessMsg(
        isBPHOrAdmin
          ? (editingItem ? 'Berita berhasil diperbarui!' : 'Berita baru berhasil dipublikasikan!')
          : 'Artikel berhasil diajukan! Menunggu persetujuan (ACC) RESTECH sebelum tayang ke publik.'
      );
      setTimeout(() => setSuccessMsg(''), 5000);
      handleCloseModal();
    } catch (err: unknown) {
      console.error('Save error:', err);
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan saat menyimpan berita.';
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  const isBPH = isUserBPH(currentUser);

  // 4. DELETE: Remove from table news & storage
  const handleDelete = async (item: NewsItem) => {
    if (!isBPH) {
      const userDept = (currentUser?.department || '').toLowerCase().trim();
      const itemDept = (item.division || '').toLowerCase().trim();
      const userName = (currentUser?.name || '').toLowerCase().trim();
      const itemAuthor = (item.author_name || '').toLowerCase().trim();

      const isOwner = (userDept && itemDept.includes(userDept)) || (userName && itemAuthor.includes(userName));
      if (!isOwner) {
        alert('Anda hanya dapat menghapus artikel milik divisi Anda sendiri.');
        return;
      }
    }

    const confirmed = window.confirm(`Apakah Anda yakin ingin menghapus berita:\n"${item.title}"?`);
    if (!confirmed) return;

    setDeletingId(item.id);
    setError('');

    try {
      if (isSupabaseConfigured()) {
        // Delete from database 'news'
        const { error: deleteError } = await supabase
          .from('news')
          .delete()
          .eq('id', item.id);

        if (deleteError) throw deleteError;

        // Also delete from 'posts' table if present
        try {
          await supabase.from('posts').delete().eq('id', item.id);
        } catch {}

        // Try deleting image from storage if applicable
        if (item.image_url && item.image_url.includes('news-images')) {
          try {
            const parts = item.image_url.split('/news-images/');
            if (parts[1]) {
              await supabase.storage.from('news-images').remove([parts[1]]);
            }
          } catch (storageErr) {
            console.warn('Storage delete warning:', storageErr);
          }
        }

        await refreshNews();
      } else {
        setNewsList((prev) => prev.filter((n) => n.id !== item.id));
      }

      setSuccessMsg('Berita berhasil dihapus.');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err: unknown) {
      console.error('Delete error:', err);
      const msg = err instanceof Error ? err.message : 'Gagal menghapus berita.';
      setError(msg);
    } finally {
      setDeletingId(null);
    }
  };

  // Department / Author Scoping:
  // - BPH / Admin: Sees all articles from all departments.
  // - Department accounts: ONLY see articles created by their own department/author.
  const departmentScopedNews = newsList.filter((item) => {
    if (isBPH) return true;
    if (!currentUser) return false;

    const userDept = (currentUser.department || '').toLowerCase().trim();
    const userName = (currentUser.name || '').toLowerCase().trim();
    const userUname = (currentUser.username || '').toLowerCase().trim();
    const itemDept = (item.division || '').toLowerCase().trim();
    const itemAuthor = (item.author_name || '').toLowerCase().trim();

    // Check if article matches department or author
    const matchesDept = userDept && (itemDept.includes(userDept) || userDept.includes(itemDept));
    const matchesAuthor = (userName && itemAuthor.includes(userName)) || (userUname && itemAuthor.includes(userUname));

    return Boolean(matchesDept || matchesAuthor);
  });

  // Filtered by search keyword
  const filteredNews = departmentScopedNews.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* ── 1. Top Header ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
              Kelola Berita
            </h1>
            {currentUser && (
              <span
                className={`px-3 py-0.5 rounded-full text-xs font-semibold border ${
                  isBPH
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                    : 'bg-accent/10 text-accent border-accent/20'
                }`}
              >
                {isBPH ? 'Semua Divisi (BPH / Admin)' : `Divisi ${currentUser.department || currentUser.name}`}
              </span>
            )}
          </div>
          <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-sm mt-1">
            {isBPH
              ? 'Manajemen dan pengawasan publikasi seluruh divisi Kabinet Sora'
              : `Daftar artikel dan publikasi resmi milik ${currentUser?.name || 'divisi Anda'}`}
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={refreshNews}
            disabled={loading}
            className="p-2.5 rounded-xl border border-slate-300 dark:border-white/10 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all disabled:opacity-50 cursor-pointer bg-white dark:bg-transparent"
            title="Refresh Data"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>

          <Link
            href="/admin/editor"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent to-accent-dark text-white text-sm font-semibold hover:shadow-[0_0_20px_rgba(114,160,193,0.35)] transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer shadow-lg shadow-accent/15"
          >
            <Plus size={18} />
            <span>+ Tulis Berita Baru (Editor)</span>
          </Link>
        </div>
      </div>

      {/* ── Feedback Notifications ── */}
      {successMsg && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-sm animate-in fade-in slide-in-from-top-2">
          <Check size={18} className="shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && !isModalOpen && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm animate-in fade-in slide-in-from-top-2">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ── 2. Search Bar ── */}
      <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 backdrop-blur-md shadow-xs">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul berita atau isi konten..."
            className="w-full pl-11 pr-4 py-2 bg-transparent text-slate-900 dark:text-white text-sm placeholder:text-slate-400 outline-none font-medium"
          />
        </div>
      </div>

      {/* ── 3. Table / List View ── */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] backdrop-blur-xl shadow-lg dark:shadow-2xl dark:shadow-black/40 overflow-hidden transition-colors">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <Loader2 size={32} className="text-accent animate-spin" />
            <p className="text-slate-600 dark:text-slate-300 text-xs tracking-wider uppercase font-semibold">
              Memuat data berita...
            </p>
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="text-center py-20 px-4">
            <FileText size={48} className="text-slate-400 dark:text-slate-500 mx-auto mb-3 opacity-60" />
            <h3 className="font-heading font-bold text-slate-900 dark:text-white text-lg sm:text-xl">Belum Ada Berita</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm mt-1.5 max-w-md mx-auto leading-relaxed">
              {search
                ? 'Tidak ditemukan berita yang cocok dengan kata kunci pencarian.'
                : 'Mulai publikasikan berita atau artikel pertama dengan menekan tombol Tambah Berita.'}
            </p>
            {!search && (
              <button
                onClick={handleOpenCreate}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent/15 border border-accent/30 text-accent text-xs font-bold hover:bg-accent/25 transition-all cursor-pointer"
              >
                <Plus size={16} />
                <span>Tambah Berita</span>
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
                  <th className="px-6 py-4">Gambar</th>
                  <th className="px-6 py-4">Judul & Ringkasan</th>
                  <th className="px-6 py-4">Divisi & Penulis</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Tanggal Dibuat</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/5 text-sm">
                {filteredNews.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors group"
                  >
                    {/* Gambar Thumbnail */}
                    <td className="px-6 py-4 w-28">
                      <div className="relative w-20 h-14 rounded-xl overflow-hidden bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 shadow-sm flex items-center justify-center shrink-0">
                        {item.image_url ? (
                          <Image
                            src={item.image_url}
                            alt={item.title}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        ) : (
                          <ImageIcon size={20} className="text-slate-400 dark:text-slate-500" />
                        )}
                      </div>
                    </td>

                    {/* Judul & Cuplikan */}
                    <td className="px-6 py-4 min-w-[280px]">
                      <h3 className="font-heading font-bold text-slate-900 dark:text-white text-sm sm:text-base leading-snug group-hover:text-accent transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-1 line-clamp-2 leading-relaxed font-normal">
                        {stripHtml(item.content) || 'Tidak ada ringkasan'}
                      </p>
                    </td>

                    {/* Divisi & Penulis */}
                    <td className="px-6 py-4 whitespace-nowrap text-xs sm:text-sm">
                      <p className="text-slate-900 dark:text-white font-semibold">{item.division || 'Umum'}</p>
                      <p className="text-slate-500 dark:text-slate-300 text-xs mt-0.5">{item.author_name || 'Penulis'}</p>
                    </td>

                    {/* Status Approval Badge */}
                    <td className="px-6 py-4 whitespace-nowrap text-xs">
                      {item.status === 'approved' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30">
                          <Check size={13} /> Disetujui / Live
                        </span>
                      )}
                      {item.status === 'rejected' && (
                        <div className="flex flex-col gap-1">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30 w-fit">
                            <X size={13} /> Ditolak
                          </span>
                          {item.rejection_reason && (
                            <span className="text-xs text-rose-500 dark:text-rose-300 italic line-clamp-1 max-w-[200px]" title={item.rejection_reason}>
                              Alasan: {item.rejection_reason}
                            </span>
                          )}
                        </div>
                      )}
                      {(!item.status || item.status === 'pending') && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
                          <Clock size={13} className="animate-pulse" /> Menunggu ACC RESTECH
                        </span>
                      )}
                    </td>

                    {/* Tanggal Dibuat */}
                    <td className="px-6 py-4 whitespace-nowrap text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 font-medium">
                        <Calendar size={14} className="text-accent" />
                        <span>{formatDate(item.created_at)}</span>
                      </div>
                    </td>

                    {/* Aksi Edit & Delete */}
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/admin/editor?id=${item.id}`}
                          className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-accent hover:bg-accent/15 border border-transparent hover:border-accent/30 transition-all cursor-pointer"
                          title="Edit Berita (TipTap Editor)"
                        >
                          <Pencil size={17} />
                        </Link>
                        <button
                          onClick={() => handleDelete(item)}
                          disabled={deletingId === item.id}
                          className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-red-500 hover:bg-red-500/15 border border-transparent hover:border-red-500/30 transition-all disabled:opacity-50 cursor-pointer"
                          title="Hapus Berita"
                        >
                          {deletingId === item.id ? (
                            <Loader2 size={17} className="animate-spin text-red-500" />
                          ) : (
                            <Trash2 size={17} />
                          )}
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

      {/* ── 4. CREATE / EDIT MODAL ── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0F141C] border border-slate-200 dark:border-white/15 p-6 sm:p-8 shadow-2xl shadow-slate-900/20 dark:shadow-black/90 max-h-[90vh] overflow-y-auto space-y-6">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                  {editingItem ? 'Edit Berita' : 'Tambah Berita Baru'}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-0.5">
                  Isi formulir berikut untuk mempublikasikan artikel
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Error Alert */}
            {error && (
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-600 dark:text-red-300 text-xs sm:text-sm">
                <AlertCircle size={18} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Input Judul */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
                  Judul Berita <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Contoh: Tim Artesion Raih Juara 1 AI Competition"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-accent focus:bg-white dark:focus:bg-white/[0.07] outline-none transition-all shadow-inner"
                />
              </div>

              {/* Upload Gambar (Supabase Storage 'news-images') */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
                  Gambar Sampul (Thumbnail)
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                  {/* Image Preview */}
                  <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 dark:bg-white/[0.03] border border-dashed border-slate-300 dark:border-white/20 flex items-center justify-center">
                    {previewUrl ? (
                      <Image
                        src={previewUrl}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="text-center p-3 text-slate-400 dark:text-slate-500">
                        <ImageIcon size={28} className="mx-auto mb-1 opacity-60" />
                        <span className="text-xs uppercase font-semibold">No Image</span>
                      </div>
                    )}
                  </div>

                  {/* File Upload Trigger */}
                  <div className="sm:col-span-2 space-y-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/[0.08] hover:border-accent transition-all cursor-pointer"
                    >
                      <Upload size={16} />
                      <span>{selectedFile ? selectedFile.name : 'Pilih File Gambar (Maks 5MB)'}</span>
                    </button>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Format didukung: JPG, PNG, WEBP.
                    </p>
                  </div>
                </div>
              </div>

              {/* Input Konten */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
                  Isi Konten Berita <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  placeholder="Tuliskan isi berita atau artikel secara lengkap di sini..."
                  rows={8}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-accent focus:bg-white dark:focus:bg-white/[0.07] outline-none transition-all shadow-inner leading-relaxed"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 text-slate-600 dark:text-gray-400 text-sm font-medium hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all disabled:opacity-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-accent to-accent-dark text-white text-sm font-bold hover:shadow-[0_0_20px_rgba(114,160,193,0.35)] transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-accent/20"
                >
                  {saving ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <span>Simpan Berita</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminPostsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-64">
          <Loader2 size={32} className="text-[#72A0C1] animate-spin" />
        </div>
      }
    >
      <NewsCrudContent />
    </Suspense>
  );
}
