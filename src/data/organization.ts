export interface OrgMember {
  id: string;
  role: string;
  name: string;
  division?: string;
  isHead?: boolean;
}

export interface OrgDivision {
  id: string;
  name: string;
  shortName: string;
  lead: OrgMember;
  secretaryTreasurer: OrgMember;
  staff: OrgMember[];
}

export interface HimpunanStructure {
  leader: OrgMember;
  viceLeader: OrgMember;
  coreOfficers: OrgMember[]; // Sekretaris 1, Sekretaris 2, Bendahara 1, Bendahara 2
  divisions: OrgDivision[];
}

export interface BadanPengawasStructure {
  leader: OrgMember;
  viceLeader: OrgMember;
  staff: OrgMember[];
}

export const HIMPUNAN_DATA: HimpunanStructure = {
  leader: {
    id: 'ketua-himpunan',
    role: 'Ketua Himpunan',
    name: 'Irgi Setiawan',
    isHead: true,
  },
  viceLeader: {
    id: 'wakil-ketua-himpunan',
    role: 'Wakil Ketua Himpunan',
    name: 'Muhammad Fathan',
    isHead: true,
  },
  coreOfficers: [
    {
      id: 'sekretaris-1',
      role: 'Sekretaris 1',
      name: 'Aqila Begum Fahm Ara',
    },
    {
      id: 'sekretaris-2',
      role: 'Sekretaris 2',
      name: 'Widya Auliani',
    },
    {
      id: 'bendahara-1',
      role: 'Bendahara 1',
      name: 'Aqilah Calysta',
    },
    {
      id: 'bendahara-2',
      role: 'Bendahara 2',
      name: 'Rachel Rehoboth',
    },
  ],
  divisions: [
    {
      id: 'strategic-relations',
      name: 'MD Strategic Relations',
      shortName: 'Strategic Relations',
      lead: {
        id: 'md-strategic-relations',
        role: 'MD Strategic Relations',
        name: 'Saskia Ananda Putri',
        division: 'Strategic Relations',
        isHead: true,
      },
      secretaryTreasurer: {
        id: 'sekben-strategic-relations',
        role: 'Sekretaris-Bendahara',
        name: 'Athaya Nasywa',
        division: 'Strategic Relations',
      },
      staff: [
        {
          id: 'staff-sr-1',
          role: 'Staff',
          name: 'Chelsea Mayren Natashya',
          division: 'Strategic Relations',
        },
        {
          id: 'staff-sr-2',
          role: 'Staff',
          name: 'Abiygurashuddhiya Ghulumy P',
          division: 'Strategic Relations',
        },
        {
          id: 'staff-sr-3',
          role: 'Staff',
          name: 'Nayla Shafa Aurelia',
          division: 'Strategic Relations',
        },
        {
          id: 'staff-sr-4',
          role: 'Staff',
          name: 'Raffi Putra Berlian',
          division: 'Strategic Relations',
        },
      ],
    },
    {
      id: 'education',
      name: 'MD Education',
      shortName: 'Education',
      lead: {
        id: 'md-education',
        role: 'MD Education',
        name: 'Bagas Hemingswara',
        division: 'Education',
        isHead: true,
      },
      secretaryTreasurer: {
        id: 'sekben-education',
        role: 'Sekretaris-Bendahara',
        name: 'Revana Ivanti Indriani',
        division: 'Education',
      },
      staff: [
        {
          id: 'staff-edu-1',
          role: 'Staff',
          name: 'Syalwa Syaidah',
          division: 'Education',
        },
        {
          id: 'staff-edu-2',
          role: 'Staff',
          name: 'Siti Khodijah Nailah',
          division: 'Education',
        },
        {
          id: 'staff-edu-3',
          role: 'Staff',
          name: 'Arifah Talitha Zahra',
          division: 'Education',
        },
      ],
    },
    {
      id: 'restech',
      name: 'MD Research & Technology',
      shortName: 'Research & Technology',
      lead: {
        id: 'md-restech',
        role: 'MD Research & Technology',
        name: 'Ahmad Ihsan M',
        division: 'Research & Technology',
        isHead: true,
      },
      secretaryTreasurer: {
        id: 'sekben-restech',
        role: 'Sekretaris-Bendahara',
        name: 'Ayunda Nugraheni K.',
        division: 'Research & Technology',
      },
      staff: [
        {
          id: 'staff-rt-1',
          role: 'Staff',
          name: 'Razka Rafa Ramadhan',
          division: 'Research & Technology',
        },
        {
          id: 'staff-rt-2',
          role: 'Staff',
          name: 'Carlos Jeffrin Joshua Worabai',
          division: 'Research & Technology',
        },
        {
          id: 'staff-rt-3',
          role: 'Staff',
          name: 'Jibril Alhafidz',
          division: 'Research & Technology',
        },
      ],
    },
    {
      id: 'finance-business',
      name: 'MD Finance & Business',
      shortName: 'Finance & Business',
      lead: {
        id: 'md-finance-business',
        role: 'MD Finance & Business',
        name: 'M. Abrar Anggoro Putra',
        division: 'Finance & Business',
        isHead: true,
      },
      secretaryTreasurer: {
        id: 'sekben-finance-business',
        role: 'Sekretaris-Bendahara',
        name: 'Danish Hafid Wibisono',
        division: 'Finance & Business',
      },
      staff: [
        {
          id: 'staff-fb-1',
          role: 'Staff',
          name: 'Thogianna Anggitouil M. S.',
          division: 'Finance & Business',
        },
        {
          id: 'staff-fb-2',
          role: 'Staff',
          name: 'Muhammad Richo Dwi Kuncoro',
          division: 'Finance & Business',
        },
        {
          id: 'staff-fb-3',
          role: 'Staff',
          name: 'Dhirendra Abisatya Arundaya',
          division: 'Finance & Business',
        },
      ],
    },
    {
      id: 'creative-branding',
      name: 'MD Creative & Branding',
      shortName: 'Creative & Branding',
      lead: {
        id: 'md-creative-branding',
        role: 'MD Creative & Branding',
        name: 'Syahidah Asma Wardana',
        division: 'Creative & Branding',
        isHead: true,
      },
      secretaryTreasurer: {
        id: 'sekben-creative-branding',
        role: 'Sekretaris-Bendahara',
        name: 'Fathiyyia Fitriani Revananda',
        division: 'Creative & Branding',
      },
      staff: [
        {
          id: 'staff-cb-1',
          role: 'Staff',
          name: 'Siti Fayza Kamila',
          division: 'Creative & Branding',
        },
        {
          id: 'staff-cb-2',
          role: 'Staff',
          name: 'Ghafara Putri Fitrian',
          division: 'Creative & Branding',
        },
        {
          id: 'staff-cb-3',
          role: 'Staff',
          name: 'Shabrina Ramadhani Kireina J.',
          division: 'Creative & Branding',
        },
      ],
    },
  ],
};

export const BADAN_PENGAWAS_DATA: BadanPengawasStructure = {
  leader: {
    id: 'ketua-bp',
    role: 'Ketua Badan Pengawas',
    name: 'Hafidz Syadi Ismallah Hidayat',
    isHead: true,
  },
  viceLeader: {
    id: 'wakil-ketua-bp',
    role: 'Wakil Ketua',
    name: 'Fildzah Wahyu Izzati',
    isHead: true,
  },
  staff: [
    {
      id: 'staff-bp-1',
      role: 'Staff',
      name: 'Cornelius Bernard',
    },
    {
      id: 'staff-bp-2',
      role: 'Staff',
      name: 'Ar Rasyid Ibrahim',
    },
    {
      id: 'staff-bp-3',
      role: 'Staff',
      name: 'Ahmad Sauqhi',
    },
    {
      id: 'staff-bp-4',
      role: 'Staff',
      name: 'Okto Teguh',
    },
    {
      id: 'staff-bp-5',
      role: 'Staff',
      name: 'Dzaki Aditya',
    },
  ],
};
