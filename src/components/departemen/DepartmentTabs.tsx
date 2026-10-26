'use client';

import Link from 'next/link';
import { departmentList } from '@/data/departments';

interface DepartmentTabsProps {
  currentSlug: string;
}

export default function DepartmentTabs({ currentSlug }: DepartmentTabsProps) {
  return (
    <div className="w-full border-b border-slate-200/80 dark:border-white/5 bg-white/80 dark:bg-[#0B0E14]/80 backdrop-blur-md sticky top-16 lg:top-20 z-30 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-start sm:justify-center gap-2 sm:gap-3 py-4 overflow-x-auto scrollbar-none">
          {departmentList.map((dept) => {
            const isActive = dept.slug.toLowerCase() === currentSlug.toLowerCase();
            return (
              <Link
                key={dept.slug}
                href={`/departemen/${dept.slug}`}
                className={`shrink-0 px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-accent text-white font-bold shadow-md shadow-accent/20'
                    : 'bg-slate-200/70 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:border-accent/40 hover:bg-slate-300/60 dark:hover:bg-white/10'
                }`}
              >
                {dept.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
