'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, LogIn, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { departmentList } from '@/data/departments';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

// ── Komponen Navbar Utama ──────────────────────────────────────────────────
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [deptDropdownOpen, setDeptDropdownOpen] = useState(false);
  const [mobileDeptOpen, setMobileDeptOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Deteksi scroll untuk efek glassmorphism & shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tutup dropdown jika user klik di luar area dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDeptDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isDeptActive = pathname.startsWith('/departemen');

  // Jangan render navbar publik di seluruh halaman panel admin (/admin/*)
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/90 dark:bg-[#0B0E14]/95 backdrop-blur-2xl border-b border-slate-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl dark:shadow-black/60'
          : 'bg-white/80 dark:bg-[#0B0E14]/85 backdrop-blur-xl border-b border-slate-200/50 dark:border-white/5 shadow-xs'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo Artesion */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center transition-all group-hover:scale-105">
              <Image
                src="/LOGO_ARTESION.png"
                alt="Logo Artesion"
                width={48}
                height={48}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-sm sm:text-base tracking-wider text-slate-900 dark:text-white group-hover:text-accent transition-colors leading-tight">
                ARTESION
              </span>
              <p className="text-[10px] sm:text-[11px] text-[#2B6CB0] dark:text-[#9BBFDB] leading-tight tracking-wider uppercase font-semibold">
                Kabinet Sora 2025/2026
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1.5">
            <Link
              href="/"
              className={cn(
                'relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                pathname === '/'
                  ? 'text-accent bg-accent/10 font-semibold'
                  : 'text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
              )}
            >
              Beranda
              {pathname === '/' && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent" />
              )}
            </Link>

            <Link
              href="/about"
              className={cn(
                'relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                pathname === '/about'
                  ? 'text-accent bg-accent/10 font-semibold'
                  : 'text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
              )}
            >
              Tentang Kami
              {pathname === '/about' && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent" />
              )}
            </Link>

            {/* Departemen Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDeptDropdownOpen(true)}
              onMouseLeave={() => setDeptDropdownOpen(false)}
            >
              <button
                onClick={() => setDeptDropdownOpen(!deptDropdownOpen)}
                className={cn(
                  'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer',
                  isDeptActive
                    ? 'text-accent bg-accent/10 font-semibold'
                    : 'text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                )}
                aria-expanded={deptDropdownOpen}
              >
                <span>Departemen</span>
                <ChevronDown
                  size={14}
                  className={cn(
                    'transition-transform duration-200',
                    deptDropdownOpen ? 'rotate-180 text-accent' : 'opacity-60'
                  )}
                />
                {isDeptActive && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent" />
                )}
              </button>

              {/* Dropdown Menu Popup */}
              <div
                className={cn(
                  'absolute top-full left-0 w-48 pt-2 transition-all duration-200 ease-out transform origin-top-left z-50',
                  deptDropdownOpen
                    ? 'opacity-100 scale-100 pointer-events-auto visible'
                    : 'opacity-0 scale-95 pointer-events-none invisible'
                )}
              >
                <div className="bg-white/95 dark:bg-[#0B0E14]/95 backdrop-blur-2xl border border-slate-200 dark:border-white/10 rounded-2xl p-1.5 shadow-2xl shadow-slate-900/10 dark:shadow-black/80">
                  <div className="space-y-0.5">
                    {departmentList.map((dept) => {
                      const isCurrent = pathname === `/departemen/${dept.slug}`;
                      return (
                        <Link
                          key={dept.slug}
                          href={`/departemen/${dept.slug}`}
                          onClick={() => setDeptDropdownOpen(false)}
                          className={cn(
                            'block px-3.5 py-2 rounded-xl text-sm font-medium transition-all',
                            isCurrent
                              ? 'bg-accent/15 text-accent font-semibold'
                              : 'text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                          )}
                        >
                          {dept.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/blog"
              className={cn(
                'relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                pathname.startsWith('/blog')
                  ? 'text-accent bg-accent/10 font-semibold'
                  : 'text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
              )}
            >
              Berita & Blog
              {pathname.startsWith('/blog') && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent" />
              )}
            </Link>
          </div>

          {/* Action Buttons: Theme Toggle & Login */}
          <div className="flex items-center gap-2.5">
            {/* Theme Toggle Button */}
            <ThemeToggle />

            <Link
              href="/login"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-accent/30 text-accent hover:bg-accent/10 hover:border-accent transition-all cursor-pointer"
            >
              <LogIn size={15} />
              <span>Masuk</span>
            </Link>

            <button
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-slate-200 dark:border-white/5 bg-white/98 dark:bg-[#0B0E14]/98 backdrop-blur-2xl',
          isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="px-4 py-6 space-y-2 max-h-[85vh] overflow-y-auto">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className={cn(
              'flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all',
              pathname === '/'
                ? 'text-accent bg-accent/10 font-semibold'
                : 'text-slate-700 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
            )}
          >
            Beranda
          </Link>

          <Link
            href="/about"
            onClick={() => setIsOpen(false)}
            className={cn(
              'flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all',
              pathname === '/about'
                ? 'text-accent bg-accent/10 font-semibold'
                : 'text-slate-700 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
            )}
          >
            Tentang Kami
          </Link>

          {/* Mobile Departemen Accordion */}
          <div className="rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileDeptOpen(!mobileDeptOpen)}
              className="w-full flex items-center justify-between px-4 py-3 text-base font-medium text-slate-800 dark:text-white"
            >
              <span className={cn(isDeptActive ? 'text-accent font-semibold' : 'text-slate-700 dark:text-[#9CA3AF]')}>
                Departemen
              </span>
              <ChevronDown
                size={16}
                className={cn(
                  'transition-transform duration-200 text-slate-400 dark:text-gray-400',
                  mobileDeptOpen ? 'rotate-180 text-accent' : ''
                )}
              />
            </button>

            {mobileDeptOpen && (
              <div className="px-2 pb-2 space-y-0.5 border-t border-slate-200 dark:border-white/5 pt-1">
                {departmentList.map((dept) => {
                  const isCurrent = pathname === `/departemen/${dept.slug}`;
                  return (
                    <Link
                      key={dept.slug}
                      href={`/departemen/${dept.slug}`}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'block px-3 py-2 rounded-lg text-sm transition-all',
                        isCurrent
                          ? 'bg-accent/15 text-accent font-semibold'
                          : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5'
                      )}
                    >
                      {dept.name}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/blog"
            onClick={() => setIsOpen(false)}
            className={cn(
              'flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all',
              pathname.startsWith('/blog')
                ? 'text-accent bg-accent/10 font-semibold'
                : 'text-slate-700 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
            )}
          >
            Berita & Blog
          </Link>

          <div className="pt-4 mt-4 border-t border-slate-200 dark:border-white/10 flex flex-col gap-3">
            <div className="flex items-center justify-between px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/5">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Mode Tampilan</span>
              <ThemeToggle />
            </div>

            <div className="sm:hidden">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-accent text-white font-semibold text-sm shadow-md shadow-accent/20 cursor-pointer"
              >
                <LogIn size={16} />
                <span>Masuk Anggota</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
