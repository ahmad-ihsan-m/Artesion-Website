import { Crown, Shield, Users } from 'lucide-react';

const board = [
  {
    tier: 'Pimpinan Inti (BPH)',
    icon: Crown,
    members: [
      { name: 'Irgi Setiawan', position: 'Ketua Himpunan', initials: 'IS' },
      { name: 'Muhammad Fathan', position: 'Wakil Ketua Himpunan', initials: 'MF' },
      { name: 'Aqila Begum Fahm Ara', position: 'Sekretaris Umum 1', initials: 'AB' },
      { name: 'Widya Aulianti', position: 'Sekretaris Umum 2', initials: 'WA' },
      { name: 'Aqilah Callysta Abygail', position: 'Bendahara Umum 1', initials: 'AC' },
      { name: 'Rachel Rehoboth', position: 'Bendahara Umum 2', initials: 'RR' },
    ],
  },
  {
    tier: 'Kepala Departemen',
    icon: Shield,
    members: [
      { name: 'Ahmad Ihsan Maulana', position: 'ketua departemen research & technology', initials: 'AM' },
      { name: 'Syahidah Asma Wardana', position: 'ketua departemen Creative Branding', initials: 'SW' },
      { name: 'Saskia Ananda Putri', position: 'ketua departemen Unity', initials: 'SP' },
      { name: 'Bagas Heningswara', position: 'ketua departemen Edusion', initials: 'BH' },
      // Tambahkan ketua departemen Internal/lainnya jika sudah ada namanya di CSV
    ],
  },
];

function Avatar({ initials, size = 'md' }: { initials: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'w-10 h-10 text-xs',
    md: 'w-14 h-14 text-sm',
    lg: 'w-20 h-20 text-lg',
  };

  return (
    <div
      className={`${sizes[size]} rounded-2xl bg-linear-to-br from-accent to-accent-dark flex items-center justify-center font-bold text-white font-heading shadow-[0_0_16px_rgba(114,160,193,0.3)] mx-auto transition-transform group-hover:scale-110`}
    >
      {initials}
    </div>
  );
}

export default function StrukturSection() {
  return (
    <section id="struktur" className="py-24 relative bg-background/20">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold text-accent tracking-widest uppercase mb-3">Kepengurusan</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-4">Badan Pengurus ARTESION 2024/2025</h2>
          <div className="h-px w-24 bg-accent/50 mx-auto" />
        </div>

        {board.map(({ tier, icon: Icon, members }) => (
          <div key={tier} className="mb-16">
            {/* Tier Label */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                <Icon size={16} className="text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-white tracking-wide uppercase text-sm">{tier}</h3>
              <div className="flex-1 h-px bg-linear-to-r from-accent/20 to-transparent" />
            </div>

            {/* Members Grid */}
            <div className={`grid gap-6 ${tier === 'Pimpinan Inti (BPH)' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6' : 'grid-cols-2 md:grid-cols-4 lg:grid-cols-4'}`}>
              {members.map((member) => (
                <div key={member.name} className="group relative p-6 rounded-3xl border border-border bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 hover:-translate-y-2 text-center">
                  <Avatar initials={member.initials} size={tier === 'Pimpinan Inti (BPH)' ? 'md' : 'sm'} />
                  <h4 className="font-semibold text-white mt-4 text-sm leading-tight group-hover:text-accent transition-colors">{member.name}</h4>
                  <p className="text-muted text-[10px] mt-1 uppercase tracking-wider font-medium">{member.position}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Note Footer */}
        <div className="text-center mt-12">
          <p className="text-muted text-xs flex items-center justify-center gap-2">
            <Users size={14} className="text-accent" />
            Struktur resmi kepengurusan ARTESION Periode 2025/2026
          </p>
        </div>
      </div>
    </section>
  );
}
