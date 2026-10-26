import { DepartmentData } from '@/data/departments';

interface DepartmentHeaderProps {
  department: DepartmentData;
}

export default function DepartmentHeader({ department }: DepartmentHeaderProps) {
  return (
    <header className="pt-10 pb-6 text-center max-w-3xl mx-auto px-4 sm:px-6">
      {/* Category Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-wider uppercase mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        Departemen
      </div>

      {/* Department Name */}
      <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
        {department.fullName}
      </h1>

      {/* Tagline / Subtitle */}
      <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
        {department.tagline || department.description}
      </p>
    </header>
  );
}
