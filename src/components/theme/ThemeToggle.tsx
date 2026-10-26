'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

const emptySubscribe = () => () => {};

interface ThemeToggleProps {
  variant?: 'switch' | 'compact';
  className?: string;
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    // Avoid hydration mismatch by rendering a placeholder of identical dimensions
    return (
      <div className={`w-[66px] h-[34px] rounded-full bg-slate-200 dark:bg-slate-800/80 border-2 border-slate-300 dark:border-slate-700 ${className}`} />
    );
  }

  const isDark = resolvedTheme === 'dark';

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      className={`relative inline-flex items-center w-[66px] h-[34px] p-1 rounded-full cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent select-none group shrink-0 ${
        isDark
          ? 'bg-[#0B132B] border-2 border-sky-500/40 hover:border-sky-400 shadow-[inset_0_2px_6px_rgba(0,0,0,0.8),0_0_15px_rgba(56,189,248,0.15)]'
          : 'bg-slate-100 border-2 border-slate-300 hover:border-amber-400 shadow-[inset_0_2px_4px_rgba(0,0,0,0.08),0_0_12px_rgba(251,191,36,0.15)]'
      } ${className}`}
      aria-label={isDark ? 'Beralih ke Light Mode' : 'Beralih ke Dark Mode'}
      title={isDark ? 'Mode Gelap aktif. Klik untuk beralih ke Mode Terang.' : 'Mode Terang aktif. Klik untuk beralih ke Mode Gelap.'}
    >
      {/* Background Track Icons (Always crisp & clearly visible) */}
      <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
        {/* Sun Icon on Track */}
        <Sun
          size={14}
          strokeWidth={2.5}
          className={`transition-all duration-300 ${
            isDark ? 'opacity-80 text-amber-400/90 scale-100' : 'opacity-0 scale-75'
          }`}
        />
        {/* Moon Icon on Track */}
        <Moon
          size={14}
          strokeWidth={2.5}
          className={`transition-all duration-300 ${
            !isDark ? 'opacity-80 text-sky-600 dark:text-sky-400 scale-100' : 'opacity-0 scale-75'
          }`}
        />
      </div>

      {/* Sliding Switch Knob */}
      <div
        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 transform shadow-lg z-10 ${
          isDark
            ? 'translate-x-[32px] bg-gradient-to-tr from-sky-500 to-indigo-500 text-white shadow-[0_0_12px_rgba(56,189,248,0.7)]'
            : 'translate-x-0 bg-gradient-to-tr from-amber-400 to-yellow-300 text-amber-950 shadow-[0_0_12px_rgba(251,191,36,0.7)]'
        } group-hover:scale-110 group-active:scale-95`}
      >
        {isDark ? (
          <Moon size={14} strokeWidth={2.5} className="transition-transform rotate-0 duration-300 text-white drop-shadow-sm" />
        ) : (
          <Sun size={14} strokeWidth={2.5} className="transition-transform rotate-0 duration-300 text-amber-950 drop-shadow-sm" />
        )}
      </div>
    </button>
  );
}
