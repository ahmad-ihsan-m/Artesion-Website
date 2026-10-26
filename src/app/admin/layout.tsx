"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LogOut, ChevronRight,
  Menu, X, Bell, Newspaper, Users,
} from "lucide-react";
import { cn, isUserBPH } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface SessionUser {
  id: string;
  username?: string;
  name: string;
  email?: string;
  role: "admin" | "department";
  department: string | null;
}

const DEFAULT_USER: SessionUser = {
  id: "",
  username: "",
  name: "Pengguna Divisi",
  role: "department",
  department: null,
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<SessionUser>(DEFAULT_USER);

  useEffect(() => {
    setMounted(true);
    const stored = sessionStorage.getItem("hima_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        setUser(DEFAULT_USER);
      }
    }
  }, []);

  async function handleLogout() {
    if (isSupabaseConfigured()) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.error("Sign out error:", err);
      }
    }
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("hima_user");
    }
    router.push("/admin/login");
  }

  // Bypass dashboard layout for admin login route & full-page editor
  if (pathname === "/admin/login" || pathname === "/admin/editor") {
    return <>{children}</>;
  }

  if (!user) return null;

  const isApprover = isUserBPH(user);

  // Nav links: Review & Approval menu is visible to all, but guarded by access control on page
  const sidebarLinks = [
    { icon: Newspaper, label: "Kelola Berita", href: "/admin/posts" },
    { icon: Bell, label: "Review & Approval (RESTECH)", href: "/admin/approvals" },
    ...(isApprover
      ? [
          { icon: Users, label: "Kelola Users & Password", href: "/admin/users" },
        ]
      : [
          { icon: Users, label: "Ganti Password Akun", href: "/admin/users" },
        ]),
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0B0E14] text-slate-900 dark:text-white transition-colors duration-200">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-white dark:bg-[#0d1117] border-r border-slate-200 dark:border-[rgba(114,160,193,0.1)] transition-transform duration-300 shadow-sm dark:shadow-none",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Brand */}
        <div className="p-6 border-b border-slate-200 dark:border-[rgba(114,160,193,0.1)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 relative flex items-center justify-center">
              <Image
                src="/LOGO_ARTESION.png"
                alt="Logo Artesion"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div>
              <span className="font-heading font-bold text-sm tracking-wider text-slate-900 dark:text-white">
                ARTESION
              </span>
              <p className="text-[10px] text-accent uppercase font-semibold">
                Admin Panel
              </p>
            </div>
          </div>
          <button
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[rgba(255,255,255,0.05)]"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {sidebarLinks.map(({ icon: Icon, label, href }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
                  active
                    ? "bg-accent/15 text-accent border border-accent/30 font-semibold"
                    : "text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[rgba(255,255,255,0.04)]"
                )}
              >
                <Icon size={16} className={active ? "text-accent" : ""} />
                <span>{label}</span>
                {active && <ChevronRight size={12} className="ml-auto opacity-60" />}
              </Link>
            );
          })}
        </nav>

        {/* User info + role badge + Logout */}
        <div className="p-4 border-t border-slate-200 dark:border-[rgba(114,160,193,0.1)]">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div
              suppressHydrationWarning
              className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            >
              {mounted && user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="min-w-0">
              <p suppressHydrationWarning className="text-slate-900 dark:text-white text-sm font-semibold truncate">
                {mounted && user?.name ? user.name : 'Admin Artesion'}
              </p>
              <p suppressHydrationWarning className="text-slate-500 dark:text-[#94A3B8] text-xs capitalize font-medium">
                {mounted && user?.role === 'department' && user?.department
                  ? `Dept. ${user.department}`
                  : mounted ? user?.role : 'admin'}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-slate-600 dark:text-[#9CA3AF] hover:text-red-500 hover:bg-red-500/10 transition-all cursor-pointer"
          >
            <LogOut size={15} />
            Keluar
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-6 h-16 bg-white/85 dark:bg-[#0B0E14]/90 backdrop-blur border-b border-slate-200 dark:border-[rgba(114,160,193,0.1)] shadow-xs">
          <button
            className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[rgba(255,255,255,0.05)] transition-all cursor-pointer"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <div className="flex items-center gap-3 ml-auto">
            {/* Theme Toggle in Admin Topbar */}
            <ThemeToggle />

            <Link
              href="/"
              target="_blank"
              className="text-xs text-slate-600 dark:text-[#94A3B8] hover:text-accent font-semibold transition-colors flex items-center gap-1 py-1.5 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5"
            >
              <span>Lihat Website</span>
              <span>→</span>
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
