'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Upload,
  Image as ImageIcon,
  Check,
  AlertCircle,
  Loader2,
  Send,
  Trash2,
} from 'lucide-react';
import TiptapEditor from '@/components/editor/TiptapEditor';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { isUserBPH } from '@/lib/utils';

function ArticleEditorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get('id');

  const [title, setTitle] = useState('');
  const [contentHtml, setContentHtml] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState<string>('');
  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const coverInputRef = useRef<HTMLInputElement>(null);

  // Load existing article if editing
  useEffect(() => {
    if (!editId || !isSupabaseConfigured()) return;
    let isMounted = true;
    async function loadArticle() {
      try {
        const { data, error: fetchErr } = await supabase
          .from('news')
          .select('title, content, image_url, division, author_name')
          .eq('id', editId)
          .single();

        if (fetchErr) throw fetchErr;

        if (data && isMounted) {
          // Check ownership if user is from department (not BPH)
          let storedUser: any = null;
          if (typeof window !== 'undefined') {
            const stored = sessionStorage.getItem('hima_user');
            if (stored) {
              try {
                storedUser = JSON.parse(stored);
              } catch {}
            }
          }

          const isBPH = isUserBPH(storedUser);
          if (!isBPH && storedUser) {
            const userDept = (storedUser.department || '').toLowerCase().trim();
            const userName = (storedUser.name || '').toLowerCase().trim();
            const userUname = (storedUser.username || '').toLowerCase().trim();
            const itemDept = (data.division || '').toLowerCase().trim();
            const itemAuthor = (data.author_name || '').toLowerCase().trim();

            const isOwner =
              (userDept && (itemDept.includes(userDept) || userDept.includes(itemDept))) ||
              (userName && (itemAuthor.includes(userName) || userName.includes(itemAuthor))) ||
              (userUname && itemAuthor.includes(userUname));

            if (!isOwner) {
              setError(`Akses Ditolak: Artikel ini milik divisi "${data.division || 'Lain'}". Anda hanya memiliki izin untuk mengedit artikel divisi Anda sendiri.`);
              return;
            }
          }

          setTitle(data.title || '');
          setContentHtml(data.content || '');
          setCoverImageUrl(data.image_url || '');
        }
      } catch (err) {
        console.error('Error loading article:', err);
      }
    }
    loadArticle();
    return () => {
      isMounted = false;
    };
  }, [editId]);

  // Handle Cover Image Upload
  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran cover gambar maksimal 5MB.');
      return;
    }

    setIsUploadingCover(true);
    setError('');

    try {
      if (isSupabaseConfigured()) {
        const fileExt = file.name.split('.').pop();
        const fileName = `cover-${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
        const filePath = `news/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('news-images')
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false,
          });

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('news-images')
          .getPublicUrl(filePath);

        setCoverImageUrl(publicUrlData.publicUrl);
      } else {
        setCoverImageUrl(URL.createObjectURL(file));
      }
    } catch (err: unknown) {
      console.error('Cover upload error:', err);
      const msg = err instanceof Error ? err.message : 'Gagal mengunggah cover gambar.';
      setError(msg);
    } finally {
      setIsUploadingCover(false);
      if (coverInputRef.current) coverInputRef.current.value = '';
    }
  };

  // Publish to Supabase table 'news'
  const handlePublish = async () => {
    if (!title.trim()) {
      setError('Judul artikel wajib diisi.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!contentHtml.trim() || contentHtml === '<p></p>') {
      setError('Konten artikel tidak boleh kosong.');
      return;
    }

    setIsPublishing(true);
    setError('');

    try {
      // Determine current logged-in user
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

      const initialStatus = isBPHOrAdmin ? 'approved' : 'pending';

      // Determine final cover image
      let finalCover = coverImageUrl;
      if (!finalCover) {
        // Extract first image from TipTap content
        const parser = new DOMParser();
        const doc = parser.parseFromString(contentHtml, 'text/html');
        const firstImg = doc.querySelector('img');
        if (firstImg && firstImg.src) {
          finalCover = firstImg.src;
        }
      }

      // Save via API route
      const res = await fetch('/api/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editId || undefined,
          title: title.trim(),
          content: contentHtml,
          image_url: finalCover || null,
          division: currentUser?.department || currentUser?.name || 'Umum',
          author_name: currentUser?.name || 'Penulis',
          status: initialStatus,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || 'Gagal menyimpan artikel.');
      }

      if (isBPHOrAdmin) {
        setSuccessMsg('Artikel berhasil dipublikasikan!');
      } else {
        setSuccessMsg('Artikel berhasil diajukan! Menunggu persetujuan (ACC) RESTECH.');
      }

      setTimeout(() => {
        router.push('/admin/posts');
      }, 1500);
    } catch (err: unknown) {
      console.error('Publishing error:', err);
      const msg = err instanceof Error ? err.message : 'Gagal memproses artikel.';
      setError(msg);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      {/* ── Top Bar Sticky Header ── */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#0B0E14]/90 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between transition-colors">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/posts"
            className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors group cursor-pointer"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Kembali</span>
          </Link>
          <span className="text-slate-300 dark:text-gray-600">|</span>
          <span className="text-xs text-slate-500 dark:text-gray-400 font-medium hidden sm:inline-block">
            {editId ? 'Mode Edit Berita' : 'Draf Baru'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Status Feedback */}
          {successMsg ? (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
              <Check size={14} />
              <span>{successMsg}</span>
            </div>
          ) : (
            <span className="text-xs text-slate-400 dark:text-gray-500 hidden sm:inline-block">
              Siap disimpan
            </span>
          )}

          {/* Publish / Submit Button */}
          <button
            type="button"
            onClick={handlePublish}
            disabled={isPublishing}
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-accent to-accent-dark text-white text-xs sm:text-sm font-bold hover:shadow-[0_0_20px_rgba(114,160,193,0.4)] transition-all hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 cursor-pointer shadow-md shadow-accent/20"
          >
            {isPublishing ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                <span>Memproses...</span>
              </>
            ) : (
              <>
                <Send size={14} />
                <span>Kirim Artikel</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* ── Editor Canvas Container ── */}
      <main className="max-w-3xl lg:max-w-4xl mx-auto px-6 sm:px-12 py-10 sm:py-16">
        {/* Error Alert */}
        {error && (
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm mb-8 animate-in fade-in">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* ── Cover Image Section (Optional Banner) ── */}
        <div className="mb-8">
          <input
            ref={coverInputRef}
            type="file"
            accept="image/*"
            onChange={handleCoverUpload}
            className="hidden"
          />

          {coverImageUrl ? (
            <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden group bg-slate-100 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-lg">
              <Image
                src={coverImageUrl}
                alt="Cover artikel"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => coverInputRef.current?.click()}
                  className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-semibold backdrop-blur-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Upload size={14} />
                  <span>Ganti Cover</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCoverImageUrl('')}
                  className="p-2 rounded-xl bg-red-500/30 hover:bg-red-500/50 text-red-300 text-xs font-semibold backdrop-blur-md transition-all cursor-pointer"
                  title="Hapus Cover"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              disabled={isUploadingCover}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-gray-400 hover:text-accent transition-colors py-1.5 cursor-pointer group"
            >
              {isUploadingCover ? (
                <Loader2 size={14} className="animate-spin text-accent" />
              ) : (
                <ImageIcon size={14} className="group-hover:scale-110 transition-transform" />
              )}
              <span>+ Tambah Gambar Sampul (Cover)</span>
            </button>
          )}
        </div>

        {/* ── Seamless Title Input ── */}
        <div className="mb-6">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Judul Artikel..."
            className="w-full text-3xl sm:text-5xl font-heading font-extrabold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-600 bg-transparent border-none outline-none tracking-tight leading-tight"
            autoFocus
          />
        </div>

        {/* ── TipTap WYSIWYG Editor ── */}
        <div className="border-t border-slate-200 dark:border-white/5 pt-6">
          <TiptapEditor
            content={contentHtml}
            onChange={(html) => setContentHtml(html)}
            onFirstImageExtracted={(imgUrl) => {
              if (!coverImageUrl) {
                setCoverImageUrl(imgUrl);
              }
            }}
          />
        </div>
      </main>
    </div>
  );
}

export default function ArticleEditorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Loader2 className="animate-spin text-accent" size={36} />
        </div>
      }
    >
      <ArticleEditorContent />
    </Suspense>
  );
}
