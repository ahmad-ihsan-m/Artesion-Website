'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn, Eye, EyeOff, Lock, Mail, AlertCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        router.push('/admin');
      } else {
        const data = await res.json();
        setError(data.message ?? 'Email atau password salah.');
      }
    } catch {
      setError('Terjadi kesalahan sistem. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  }

  return (
    /**
     * FIX: Tambahkan pt-16 (mobile) dan lg:pt-20 (desktop) untuk margin dari navbar.
     * min-h-screen diubah agar menghitung sisa tinggi setelah dipotong navbar.
     */
    <div className="min-h-[calc(100vh-64px)] lg:min-h-[calc(100vh-80px)] flex items-center justify-center relative bg-background overflow-hidden text-foreground pt-4 pb-12">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-md mx-auto px-4">
        {/* Card Glassmorphism */}
        <div className="glass-card rounded-[32px] border border-border p-8 sm:p-10 shadow-2xl shadow-black/60 relative overflow-hidden bg-white/[0.01]">
          <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none text-accent">
            <Sparkles size={80} strokeWidth={1} />
          </div>

          {/* Logo Artesion Resmi */}
          <div className="text-center mb-10">
            <div className="relative w-20 h-20 lg:w-24 lg:h-24 flex items-center justify-center mx-auto mb-6 group">
              <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full group-hover:bg-accent/40 transition-colors duration-500" />

              <div className="relative w-16 h-16 lg:w-20 lg:h-20 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                <Image src="/LOGO_ARTESION.png" alt="Logo Artesion" width={80} height={80} className="object-contain" priority />
              </div>
            </div>

            <h1 className="font-heading font-bold text-2xl text-white tracking-tight">Login Pengurus</h1>
            <p className="text-accent text-[10px] mt-2 uppercase tracking-[0.2em] font-black">Artesion IPB University</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs mb-8 animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-muted uppercase tracking-widest ml-1">Official Email</label>
              <div className="relative group">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-accent transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="pengurus@artesion.ipb.ac.id"
                  required
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/[0.03] border border-border text-white text-sm placeholder:text-muted/30 focus:border-accent/50 focus:bg-white/[0.05] outline-none transition-all shadow-inner"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-muted uppercase tracking-widest ml-1">Security Key</label>
              <div className="relative group">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-accent transition-colors" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-white/[0.03] border border-border text-white text-sm placeholder:text-muted/30 focus:border-accent/50 focus:bg-white/[0.05] outline-none transition-all shadow-inner"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-accent transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-linear-to-r from-accent to-accent-dark text-white font-bold text-sm hover:shadow-[0_0_32px_rgba(114,160,193,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:-translate-y-1 active:scale-95 shadow-lg shadow-accent/10"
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

          <div className="mt-8 pt-8 border-t border-border/50 text-center">
            <Link href="/" className="text-xs text-muted hover:text-accent transition-colors flex items-center justify-center gap-2 font-medium">
              <span>←</span> Kembali ke Home Page
            </Link>
          </div>
        </div>

        {/* Copyright Note */}
        <p className="text-center text-[9px] text-muted/30 mt-8 uppercase tracking-[0.3em] font-medium">Internal Access Only &bull; Artesion AI System</p>
      </div>
    </div>
  );
}
