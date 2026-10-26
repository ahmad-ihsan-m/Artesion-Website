'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn, Eye, EyeOff, Lock, User, AlertCircle, ShieldCheck, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!username.trim() || !password) {
      setError('Username dan password wajib diisi.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username.trim(),
          password: password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Username atau password salah.');
        setLoading(false);
        return;
      }

      // Save admin session to sessionStorage
      if (typeof window !== 'undefined' && data.user) {
        sessionStorage.setItem('hima_user', JSON.stringify(data.user));
      }

      router.push('/admin/posts');
    } catch (err: unknown) {
      console.error('Admin login error:', err);
      setError('Gagal terhubung ke server autentikasi.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-background overflow-hidden text-foreground px-4 py-12 transition-colors duration-200">
      {/* Top-Right Theme Toggle Floating Button */}
      <div className="fixed top-6 right-6 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
        <ThemeToggle />
      </div>

      {/* Dynamic Background Glow & Grid */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-accent/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-md mx-auto">
        {/* Admin Card */}
        <div className="relative rounded-[32px] border border-slate-200 dark:border-white/10 p-8 sm:p-10 shadow-xl dark:shadow-2xl shadow-slate-900/10 dark:shadow-black/80 bg-white/90 dark:bg-white/[0.02] backdrop-blur-2xl overflow-hidden transition-colors">
          {/* Subtle Ambient Sparkle */}
          <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none text-accent">
            <Sparkles size={80} strokeWidth={1} />
          </div>

          {/* Header & Logo */}
          <div className="text-center mb-8">
            <div className="relative w-20 h-20 flex items-center justify-center mx-auto mb-5 group">
              <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full group-hover:bg-accent/40 transition-colors duration-500" />
              <div className="relative w-16 h-16 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                <Image
                  src="/LOGO_ARTESION.png"
                  alt="Logo Artesion"
                  width={64}
                  height={64}
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Badge Security */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest mb-3">
              <ShieldCheck size={13} />
              <span>Admin Portal</span>
            </div>

            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
              Portal Admin
            </h1>
            <p className="text-slate-600 dark:text-gray-400 text-xs mt-1">
              Masuk untuk mengelola konten dan sistem Artesion
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs mb-6 animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Field Username */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-700 dark:text-gray-400 uppercase tracking-widest ml-1">
                Username
              </label>
              <div className="relative group">
                <User
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-gray-500 group-focus-within:text-accent transition-colors"
                />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  required
                  autoCapitalize="none"
                  autoCorrect="off"
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 dark:placeholder:text-gray-600 focus:border-accent focus:bg-white dark:focus:bg-white/[0.05] outline-none transition-all shadow-inner"
                />
              </div>
            </div>

            {/* Field Password */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-700 dark:text-gray-400 uppercase tracking-widest ml-1">
                Password
              </label>
              <div className="relative group">
                <Lock
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-gray-500 group-focus-within:text-accent transition-colors"
                />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 dark:placeholder:text-gray-600 focus:border-accent focus:bg-white dark:focus:bg-white/[0.05] outline-none transition-all shadow-inner"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-gray-500 hover:text-accent transition-colors cursor-pointer"
                  aria-label={showPass ? 'Sembunyikan password' : 'Lihat password'}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl bg-gradient-to-r from-accent to-accent-dark text-white font-bold text-sm hover:shadow-[0_0_25px_rgba(114,160,193,0.35)] disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5 active:scale-95 shadow-lg shadow-accent/20 mt-2 cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={17} />
                  <span>Masuk ke Dashboard</span>
                </>
              )}
            </button>
          </form>

          {/* Footer Navigation */}
          <div className="mt-7 pt-6 border-t border-slate-200 dark:border-white/5 text-center">
            <Link
              href="/"
              className="text-xs text-slate-600 dark:text-gray-400 hover:text-accent transition-colors inline-flex items-center gap-1.5 font-medium cursor-pointer"
            >
              <span>←</span>
              <span>Kembali ke Website Utama</span>
            </Link>
          </div>
        </div>

        {/* Security watermark */}
        <p className="text-center text-[9px] text-slate-400 dark:text-gray-600 mt-6 uppercase tracking-[0.25em] font-medium">
          Protected Area &bull; Artesion Management System
        </p>
      </div>
    </div>
  );
}
