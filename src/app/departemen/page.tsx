import { Metadata } from "next";
import { Code2, Palette, Megaphone, Users, BookOpen, Globe, Trophy, Wrench, Zap, Mail } from "lucide-react";
import { MOCK_DEPARTMENTS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Departemen",
  description: "Struktur departemen dan kepengurusan HIMA IF Telkom University",
};

const iconMap: Record<string, React.ElementType> = {
  Users, Megaphone, Palette, BookOpen, Trophy, Globe, Wrench, Zap, Code2,
};

const memberRoles = {
  "PSDM": ["Kepala Departemen", "Wakil Kadep", "Staff Pelatihan", "Staff Event", "Staff Pengembangan"],
  "Humas": ["Kepala Departemen", "Wakil Kadep", "Staff Media", "Staff Kerjasama"],
  "Kominfo": ["Kepala Departemen", "Wakil Kadep", "Staff Desain", "Staff Sosmed", "Staff Web"],
  "Akademik": ["Kepala Departemen", "Wakil Kadep", "Staff Tutoring", "Staff Kurikulum"],
  "Kesma": ["Kepala Departemen", "Wakil Kadep", "Staff Beasiswa", "Staff Kesehatan"],
  "Hublu": ["Kepala Departemen", "Wakil Kadep", "Staff Eksternal", "Staff Networking"],
  "Riset & Tek": ["Kepala Departemen", "Wakil Kadep", "Staff Riset", "Staff Teknologi", "Staff Inovasi"],
  "Kewirausahaan": ["Kepala Departemen", "Wakil Kadep", "Staff Inkubasi", "Staff Marketing"],
};

export default function DepartemenPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="relative py-16 border-b border-[rgba(114,160,193,0.1)]">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold text-[#72A0C1] tracking-widest uppercase mb-3">
            Struktur Organisasi
          </span>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white mb-4">
            Departemen HIMA IF
          </h1>
          <p className="text-[#9CA3AF] max-w-xl mx-auto">
            8 departemen fungsional yang bersinergi untuk menjalankan program kerja HIMA IF Telkom University.
          </p>
        </div>
      </div>

      {/* Quick Nav */}
      <div className="border-b border-[rgba(114,160,193,0.1)] sticky top-16 lg:top-20 z-30 bg-[#0B0E14]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {MOCK_DEPARTMENTS.map((dept) => (
              <a
                key={dept.id}
                href={`#${dept.slug}`}
                className="flex-shrink-0 px-4 py-1.5 rounded-lg text-xs font-medium text-[#6B7280] hover:text-[#72A0C1] hover:bg-[rgba(114,160,193,0.08)] transition-all"
              >
                {dept.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {MOCK_DEPARTMENTS.map((dept, i) => {
          const Icon = iconMap[dept.icon] ?? Users;
          const roles = memberRoles[dept.name as keyof typeof memberRoles] ?? [];
          const isEven = i % 2 === 0;

          return (
            <div
              key={dept.id}
              id={dept.slug}
              className="glass-card rounded-3xl p-8 lg:p-10 relative overflow-hidden scroll-mt-32"
            >
              {/* Background decoration */}
              <div
                className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] opacity-40"
                style={{ background: `${dept.color}08` }}
              />

              <div className={`relative grid lg:grid-cols-2 gap-8 items-start ${!isEven ? "lg:grid-flow-dense" : ""}`}>
                {/* Info */}
                <div className={!isEven ? "lg:col-start-2" : ""}>
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
                      style={{ background: `${dept.color}18`, border: `1px solid ${dept.color}33` }}
                    >
                      <Icon size={24} style={{ color: dept.color }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-heading font-bold text-2xl text-white">{dept.name}</h2>
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${dept.color}18`, color: dept.color, border: `1px solid ${dept.color}30` }}>
                          {dept.member_count} anggota
                        </span>
                      </div>
                      <p className="text-[#6B7280] text-sm">{dept.description.slice(0, 40)}...</p>
                    </div>
                  </div>

                  <p className="text-[#9CA3AF] leading-relaxed mb-6">{dept.description}</p>

                  {/* Head */}
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-[rgba(114,160,193,0.05)] border border-[rgba(114,160,193,0.1)] mb-5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${dept.color}, #4a7fa5)` }}
                    >
                      {dept.head_name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{dept.head_name}</p>
                      <p className="text-[#6B7280] text-xs">Kepala Departemen {dept.name}</p>
                    </div>
                  </div>

                  <a
                    href={`mailto:dept.${dept.slug}@hima-if.ac.id`}
                    className="inline-flex items-center gap-2 text-sm text-[#72A0C1] hover:text-white transition-colors"
                  >
                    <Mail size={14} />
                    dept.{dept.slug}@hima-if.ac.id
                  </a>
                </div>

                {/* Structure */}
                <div className={!isEven ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <h3 className="font-heading font-semibold text-white text-sm mb-4 flex items-center gap-2">
                    <span className="w-1 h-4 rounded-full" style={{ background: dept.color }} />
                    Struktur Tim
                  </h3>
                  <div className="space-y-2">
                    {roles.map((role, j) => (
                      <div
                        key={role}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(114,160,193,0.06)] hover:border-[rgba(114,160,193,0.15)] transition-all group"
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: j === 0 ? dept.color : j === 1 ? `${dept.color}99` : `${dept.color}44` }}
                        />
                        <span className="text-sm text-[#9CA3AF] group-hover:text-[#D1D5DB] transition-colors">{role}</span>
                        {j === 0 && (
                          <span className="ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: `${dept.color}18`, color: dept.color }}>
                            Ketua
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
