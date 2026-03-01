import { Crown, Shield, Users } from "lucide-react";

const board = [
  {
    tier: "Pimpinan Inti",
    icon: Crown,
    members: [
      { name: "Muhammad Rizky", position: "Ketua Umum", initials: "MR" },
      { name: "Salsabila Putri", position: "Wakil Ketua Umum", initials: "SP" },
      { name: "Annisa Rahmah", position: "Sekretaris Umum", initials: "AR" },
      { name: "Bintang Pratama", position: "Bendahara Umum", initials: "BP" },
    ],
  },
  {
    tier: "Kepala Departemen",
    icon: Shield,
    members: [
      { name: "Farhan Akbar", position: "Kadep PSDM", initials: "FA" },
      { name: "Dewi Lestari", position: "Kadep Humas", initials: "DL" },
      { name: "Reza Maulana", position: "Kadep Kominfo", initials: "RM" },
      { name: "Nadia Safitri", position: "Kadep Akademik", initials: "NS" },
      { name: "Irfan Hakim", position: "Kadep Kesma", initials: "IH" },
      { name: "Layla Amara", position: "Kadep Hublu", initials: "LA" },
      { name: "Dimas Setiawan", position: "Kadep Riset & Tek", initials: "DS" },
      { name: "Cindy Permata", position: "Kadep Wirausaha", initials: "CP" },
    ],
  },
];

function Avatar({ initials, size = "md" }: { initials: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-10 h-10 text-xs", md: "w-14 h-14 text-sm", lg: "w-20 h-20 text-lg" };
  return (
    <div className={`${sizes[size]} rounded-2xl bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center font-bold text-white font-heading shadow-[0_0_16px_rgba(114,160,193,0.3)] mx-auto`}>
      {initials}
    </div>
  );
}

export default function StrukturSection() {
  return (
    <section id="struktur" className="py-24 relative bg-[rgba(17,24,37,0.2)]">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold text-[#72A0C1] tracking-widest uppercase mb-3">
            Kepengurusan
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-4">
            Badan Pengurus 2024/2025
          </h2>
          <div className="accent-divider w-24 mx-auto" />
        </div>

        {board.map(({ tier, icon: Icon, members }) => (
          <div key={tier} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[rgba(114,160,193,0.1)] border border-[rgba(114,160,193,0.2)] flex items-center justify-center">
                <Icon size={16} className="text-[#72A0C1]" />
              </div>
              <h3 className="font-heading font-semibold text-white">{tier}</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-[rgba(114,160,193,0.2)] to-transparent" />
            </div>

            <div className={`grid gap-4 ${tier === "Pimpinan Inti" ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8"}`}>
              {members.map((member) => (
                <div
                  key={member.name}
                  className="glass-card rounded-2xl p-5 text-center group hover:-translate-y-1 transition-all duration-300"
                >
                  <Avatar initials={member.initials} size={tier === "Pimpinan Inti" ? "lg" : "md"} />
                  <h4 className="font-semibold text-white mt-3 text-sm leading-tight">{member.name}</h4>
                  <p className="text-[#72A0C1] text-xs mt-1">{member.position}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Note */}
        <div className="text-center mt-8">
          <p className="text-[#4B5563] text-sm flex items-center justify-center gap-2">
            <Users size={14} className="text-[#72A0C1]" />
            Data kepengurusan bersifat ilustrasi. Perbarui sesuai kebutuhan organisasi.
          </p>
        </div>
      </div>
    </section>
  );
}
