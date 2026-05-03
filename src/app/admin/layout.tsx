"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, FileText, Upload, LogOut, ChevronRight,
  Menu, X, Bell, Newspaper, Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "department";
  department: string | null;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
        } else {
          router.push("/login");
        }
      })
      .catch(() => router.push("/login"));
  }, [router]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  if (!user) return null;

  // Build nav links based on role
  const sidebarLinks = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" },
    { icon: Newspaper, label: "Kelola Posts", href: "/admin/posts" },
    // Existing features — untouched
    { icon: FileText, label: "Kelola Blog (Legacy)", href: "/admin/blog" },
    { icon: Upload, label: "Kelola Materi", href: "/admin/materi" },
    // Admin-only
    ...(user.role === "admin"
      ? [{ icon: Users, label: "Kelola Users", href: "/admin/users" }]
      : []),
  ];

  return (
    <div className="flex min-h-screen bg-[#0B0E14]">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-[#0d1117] border-r border-[rgba(114,160,193,0.1)] transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-[rgba(114,160,193,0.1)]">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center shadow-[0_0_12px_rgba(114,160,193,0.3)]">
              <span className="font-heading font-black text-sm text-white">H</span>
            </div>
            <div>
              <p className="font-heading font-bold text-white text-sm">HIMA IF</p>
              <p className="text-[10px] text-[#72A0C1] tracking-widest uppercase">Admin Panel</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {sidebarLinks.map(({ icon: Icon, label, href }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
                  active
                    ? "bg-[rgba(114,160,193,0.12)] text-[#72A0C1] border border-[rgba(114,160,193,0.2)]"
                    : "text-[#6B7280] hover:text-white hover:bg-[rgba(255,255,255,0.04)]"
                )}
              >
                <Icon size={16} className={active ? "text-[#72A0C1]" : ""} />
                <span>{label}</span>
                {active && <ChevronRight size={12} className="ml-auto opacity-60" />}
              </Link>
            );
          })}
        </nav>

        {/* User info + role badge + Logout */}
        <div className="p-4 border-t border-[rgba(114,160,193,0.1)]">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate">{user.name}</p>
              <p className="text-[#4B5563] text-xs capitalize">
                {user.role === "department" && user.department
                  ? `Dept. ${user.department}`
                  : user.role}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[#6B7280] hover:text-red-400 hover:bg-red-500/10 transition-all"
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
        <header className="sticky top-0 z-30 flex items-center justify-between px-6 h-16 bg-[#0B0E14]/90 backdrop-blur border-b border-[rgba(114,160,193,0.1)]">
          <button
            className="lg:hidden p-2 rounded-lg text-[#6B7280] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-all"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <div className="flex items-center gap-3 ml-auto">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-all">
              <Bell size={16} />
            </button>
            <Link
              href="/"
              target="_blank"
              className="text-xs text-[#6B7280] hover:text-[#72A0C1] transition-colors"
            >
              Lihat Website →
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
