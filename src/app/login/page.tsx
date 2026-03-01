"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn, Eye, EyeOff, Lock, Mail, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        router.push("/admin");
      } else {
        const data = await res.json();
        setError(data.message ?? "Email atau password salah.");
      }
    } catch {
      setError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-radial from-[rgba(114,160,193,0.06)] via-transparent to-transparent" />

      <div className="relative w-full max-w-md mx-auto px-4">
        {/* Card */}
        <div className="glass-card rounded-3xl p-8 sm:p-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center mx-auto mb-4 shadow-[0_0_32px_rgba(114,160,193,0.4)]">
              <span className="font-heading font-black text-2xl text-white">H</span>
            </div>
            <h1 className="font-heading font-bold text-2xl text-white">Login Pengurus</h1>
            <p className="text-[#6B7280] text-sm mt-1">Masuk ke dashboard HIMA IF</p>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-6">
              <AlertCircle size={15} className="flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-[#9CA3AF] mb-2">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4B5563]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="pengurus@hima-if.ac.id"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm placeholder:text-[#374151] focus:border-[rgba(114,160,193,0.5)] outline-none transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-[#9CA3AF] mb-2">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4B5563]" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(114,160,193,0.15)] text-[#E5E7EB] text-sm placeholder:text-[#374151] focus:border-[rgba(114,160,193,0.5)] outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4B5563] hover:text-[#72A0C1] transition-colors"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#72A0C1] to-[#4a7fa5] text-white font-semibold text-sm hover:shadow-[0_0_24px_rgba(114,160,193,0.4)] disabled:opacity-60 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <LogIn size={16} />
              )}
              {loading ? "Masuk..." : "Masuk ke Dashboard"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[rgba(114,160,193,0.1)] text-center">
            <Link href="/" className="text-sm text-[#4B5563] hover:text-[#72A0C1] transition-colors">
              ← Kembali ke halaman utama
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-[#374151] mt-4">
          Halaman ini hanya untuk Badan Pengurus HIMA IF
        </p>
      </div>
    </div>
  );
}
