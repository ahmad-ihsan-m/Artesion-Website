'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn, Eye, EyeOff, Lock, User, AlertCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export default function LoginPage() {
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

      // Save user session to sessionStorage
      if (typeof window !== 'undefined' && data.user) {
        sessionStorage.setItem('hima_user', JSON.stringify(data.user));
      }

      router.push('/admin/posts');
    } catch (err: unknown) {
      console.error('Login error:', err);
      setError('Tidak dapat terhubung ke server. Silakan coba lagi.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] lg:min-h-[calc(100vh-80px)] flex items-center justify-center relative bg-background overflow-hidden text-foreground pt-4 pb-12">
      {/* Top-Right Theme Toggle Floating Button */}
      <div className="fixed top-6 right-6 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
        <ThemeToggle />
      </div>

      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-md mx-auto px-4">
        {/* Card Glassmorphism */}
        <div className="glass-card rounded-[32px] border border-slate-200/80 dark:border-border p-8 sm:p-10 shadow-2xl shadow-slate-900/10 dark:shadow-black/60 relative overflow-hidden bg-white/90 dark:bg-white/[0.01]">
          <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none text-accent">
            <Sparkles size={80} strokeWidth={1} />
          </div>

          {/* Logo Artesion Resmi */}
          <div className="text-center mb-10">
            <div className="relative w-20 h-20 lg:w-24 lg:h-24 flex items-center justify-center mx-auto mb-6 group">
              <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full group-hover:bg-accent/40 transition-colors duration-500" />

              <div className="relative w-16 h-16 lg:w-20 lg:h-20 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                <Image
                  src="/LOGO_ARTESION.png"
                  alt="Logo Artesion"
                  width={80}
                  height={80}
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <h1 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white tracking-tight">Login Pengurus</h1>
            <p className="text-accent text-xs mt-1.5 uppercase tracking-wider font-bold">Artesion IPB University</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-600 dark:text-red-300 text-xs sm:text-sm mb-6 animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Field Username */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1">Username</label>
              <div className="relative group">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  required
                  autoCapitalize="none"
                  autoCorrect="off"
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-accent focus:bg-white dark:focus:bg-white/[0.07] outline-none transition-all shadow-inner"
                />
              </div>
            </div>

            {/* Field Password */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider ml-1">Password</label>
              <div className="relative group">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-accent focus:bg-white dark:focus:bg-white/[0.07] outline-none transition-all shadow-inner"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-accent transition-colors cursor-pointer"
                  aria-label={showPass ? 'Sembunyikan password' : 'Lihat password'}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-gradient-to-r from-accent to-accent-dark text-white font-bold text-sm sm:text-base hover:shadow-[0_0_32px_rgba(114,160,193,0.35)] disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5 active:scale-95 shadow-lg shadow-accent/20 cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={18} />
                  <span>Akses Dashboard</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 text-center">
            <Link href="/" className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 hover:text-accent transition-colors inline-flex items-center justify-center gap-2 font-medium cursor-pointer">
              <span>←</span> Kembali ke Halaman Utama
            </Link>
          </div>
        </div>

        {/* Copyright Note */}
        <p className="text-center text-xs text-slate-500 mt-6 uppercase tracking-wider font-medium">Internal Access Only &bull; Artesion AI System</p>
      </div>
    </div>
  );
}
