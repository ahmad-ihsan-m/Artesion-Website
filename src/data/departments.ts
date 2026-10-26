export interface Member {
  name: string;
  position: string;
  image: string;
  imagePosition?: string;
}

export interface Proker {
  nama: string;
  pj: string;
  description: string;
}

export interface DepartmentData {
  slug: string;
  name: string;
  fullName: string;
  tagline: string;
  description: string;
  groupPhoto: string;
  featuredMembers: [Member, Member]; // [Left Member, Right Member]
  allMembers?: Member[];
  proker?: Proker[];
}

export const departments: Record<string, DepartmentData> = {
  bph: {
    slug: "bph",
    name: "BPH",
    fullName: "Badan Pengurus Harian",
    tagline: "Pusat manajemen strategis, administrasi, dan koordinasi arah kebijakan organisasi.",
    description:
      "Badan Pengurus Harian (BPH) merupakan inti penggerak organisasi yang memegang kendali atas tata kelola administratif, manajemen keuangan, serta penentuan arah strategis seluruh kegiatan himpunan mahasiswa.",
    groupPhoto: "/Foto_Kabinet/BPH/BPH-Enhanced-NR.jpg",
    featuredMembers: [
      {
        name: "Irgi Setiawan",
        position: "Ketua Himpunan",
        image: "/Foto_Kabinet/BPH/Irgi Setiawan_Ketua Hima.jpg",
      },
      {
        name: "Muhammad Fathan",
        position: "Wakil Ketua Himpunan",
        image: "/Foto_Kabinet/BPH/Muhammad Fathan_Wakahin.jpg",
      },
    ],
    allMembers: [
      {
        name: "Irgi Setiawan",
        position: "Ketua Himpunan",
        image: "/Foto_Kabinet/BPH/Irgi Setiawan_Ketua Hima.jpg",
      },
      {
        name: "Muhammad Fathan",
        position: "Wakil Ketua Himpunan",
        image: "/Foto_Kabinet/BPH/Muhammad Fathan_Wakahin.jpg",
      },
      {
        name: "Aqila Begum Fahm Ara",
        position: "Sekretaris Umum 1",
        image: "/Foto_Kabinet/BPH/Aqila Begum Fahm Ara_Sekum 1.jpg",
      },
      {
        name: "Widya Aulianti",
        position: "Sekretaris Umum 2",
        image: "/Foto_Kabinet/BPH/Widya Aulianti_Sekum 2.jpg",
      },
      {
        name: "Aqilah Callysta Abygail Febyan",
        position: "Bendahara Umum 1",
        image: "/Foto_Kabinet/BPH/Aqilah Callysta Abygail Febyan_Bendum 1.jpg",
      },
      {
        name: "Rachel Rehoboth Lumbantobing",
        position: "Bendahara Umum 2",
        image: "/Foto_Kabinet/BPH/Rachel Rehoboth Lumbantobing_Bendum2.jpg",
      },
    ],
    proker: [
      {
        nama: "Welcoming Party",
        pj: "Aqilah Callysta Abygail Febyan",
        description: "Kegiatan penyambutan anggota baru untuk membangun kedekatan dan rasa kepemilikan terhadap organisasi.",
      },
      {
        nama: "Rapat Pimpinan",
        pj: "Muhammad Fathan",
        description: "Forum koordinasi antara ketua dan kepala departemen untuk membahas arah kebijakan dan evaluasi berkala.",
      },
      {
        nama: "Rapat General",
        pj: "Widya Aulianti",
        description: "Pertemuan rutin seluruh anggota organisasi untuk sinkronisasi program kerja antar departemen.",
      },
      {
        nama: "Masa Pengenalan Prodi AI",
        pj: "Irgi Setiawan",
        description: "Program edukatif untuk mengenalkan lingkungan akademik kepada mahasiswa baru.",
      },
      {
        nama: "AI Challenge Festival",
        pj: "Aqila Begum Fahm Ara",
        description: "Kompetisi yang menantang kreativitas dalam pemecahan masalah menggunakan teknologi AI.",
      },
    ],
  },

  bp: {
    slug: "bp",
    name: "BP",
    fullName: "Badan Pengawas",
    tagline: "Pengawas independen kinerja organisasi, penjaga nilai, dan penjamin kepatuhan AD/ART.",
    description:
      "Badan Pengawas (BP) bertugas mengawasi jalannya roda kepengurusan himpunan, mengevaluasi ketercapaian target program kerja, serta menjamin seluruh aktivitas organisasi tetap selaras dengan peraturan dan aspirasi mahasiswa.",
    groupPhoto: "/Foto_Kabinet/BP/BP-Enhanced-NR.jpg",
    featuredMembers: [
      {
        name: "Hafidz Syadi Ismallah Hidayat",
        position: "Ketua Badan Pengawas",
        image: "/Foto_Kabinet/BP/Hafidz Syadi Ismallah Hidayat_Ketua.jpg",
      },
      {
        name: "Fildzah Wahyu Izzati",
        position: "Wakil Ketua Badan Pengawas",
        image: "/Foto_Kabinet/BP/Fildzah Wahyu Izzati_Wakil.jpg",
      },
    ],
    allMembers: [
      {
        name: "Hafidz Syadi Ismallah Hidayat",
        position: "Ketua Badan Pengawas",
        image: "/Foto_Kabinet/BP/Hafidz Syadi Ismallah Hidayat_Ketua.jpg",
      },
      {
        name: "Fildzah Wahyu Izzati",
        position: "Wakil Ketua Badan Pengawas",
        image: "/Foto_Kabinet/BP/Fildzah Wahyu Izzati_Wakil.jpg",
      },
      {
        name: "Cornelius Bernard Harefa",
        position: "Staff Badan Pengawas",
        image: "/Foto_Kabinet/BP/Cornelius Bernard Harefa_Staff.jpg",
      },
      {
        name: "Ar Rasyid Ibrahim Huwaidi",
        position: "Staff Badan Pengawas",
        image: "/Foto_Kabinet/BP/Ar Rasyid Ibrahim Huwaidi_staff.jpg",
      },
      {
        name: "Ahmad Sauqhi Badrani",
        position: "Staff Badan Pengawas",
        image: "/Foto_Kabinet/BP/Ahmad Sauqhi Badrani_Staff.jpg",
      },
      {
        name: "Okto Teguh Budi Santoso",
        position: "Staff Badan Pengawas",
        image: "/Foto_Kabinet/BP/Octo_Staff.jpeg",
      },
      {
        name: "Dzaki Aditya Nurtyahyadi",
        position: "Staff Badan Pengawas",
        image: "/Foto_Kabinet/BP/Dzaki Aditya Nurtyahyadi_staff.jpg",
      },
    ],
    proker: [
      {
        nama: "Fungsi Legislatif",
        pj: "Hafidz Syadi Ismallah H.",
        description: "Penjaringan aspirasi mahasiswa, Musyawarah Kerja, pencerdasan peraturan organisasi, dan suksesi kepengurusan.",
      },
      {
        nama: "Fungsi Pengawasan",
        pj: "Fildzah Wahyu Izzati",
        description: "Laporan bulanan berkala, evaluasi peer-to-peer, survei kepuasan kinerja, dan audit program kerja tahunan.",
      },
    ],
  },

  restech: {
    slug: "restech",
    name: "Restech",
    fullName: "Riset & Teknologi",
    tagline: "Eksplorasi kecerdasan buatan, inovasi teknologi terdepan, dan publikasi riset ilmiah.",
    description:
      "Departemen Riset dan Teknologi berfokus pada pengembangan riset mutakhir di bidang Machine Learning, Deep Learning, Big Data Analytics, serta perancangan produk teknologi terapan yang membawa dampak bagi dunia nyata.",
    groupPhoto: "/Foto_Kabinet/Restech/RESTECH.jpg",
    featuredMembers: [
      {
        name: "Ahmad Ihsan Maulana",
        position: "Ketua Departemen",
        image: "/Foto_Kabinet/Restech/Ahmad Ihsan Maulana_Kadept Restech.jpg",
      },
      {
        name: "Ayunda Nugraheni Khoerunnisa",
        position: "Sekretaris & Bendahara",
        image: "/Foto_Kabinet/Restech/Ayunda Nugraheni Khoerunnisa_Sekben.jpg",
      },
    ],
    allMembers: [
      {
        name: "Ahmad Ihsan Maulana",
        position: "Ketua Departemen",
        image: "/Foto_Kabinet/Restech/Ahmad Ihsan Maulana_Kadept Restech.jpg",
      },
      {
        name: "Ayunda Nugraheni Khoerunnisa",
        position: "Sekretaris & Bendahara",
        image: "/Foto_Kabinet/Restech/Ayunda Nugraheni Khoerunnisa_Sekben.jpg",
      },
      {
        name: "Razka Rafa Ramadhan",
        position: "Staff Data Research Squad",
        image: "/Foto_Kabinet/Restech/Razka Rafa Ramadhan_Staff.jpg",
      },
      {
        name: "Carlos Jeffrin Joshua",
        position: "Staff Tech Insight",
        image: "/Foto_Kabinet/Restech/Carlos Jeffrin Joshua_Staff.jpg",
      },
      {
        name: "Jibril Alhafidz",
        position: "Staff Innovasion",
        image: "/Foto_Kabinet/Restech/Jibril Alhafidz_Staff.jpeg",
        imagePosition: "67% center",
      },
    ],
    proker: [
      {
        nama: "INNOVASION",
        pj: "Jibril Alhafidz",
        description: "Mini PKM Challenge untuk melatih penyusunan ide proyek, pitching teknologi, dan persiapan capstone project.",
      },
      {
        nama: "DATA RESEARCH SQUAD (DASHAD)",
        pj: "Razka Rafa Ramadhan",
        description: "Tim riset spesialis yang mengeksplorasi model LLM, Computer Vision, dan penulisan publikasi ilmiah.",
      },
      {
        nama: "TECH INSIGHT",
        pj: "Carlos Jeffrin Joshua",
        description: "Publikasi edukasi berkala mengenai tren teknologi kecerdasan buatan, algoritma terbaru, dan tools modern.",
      },
    ],
  },

  cnb: {
    slug: "cnb",
    name: "CNB",
    fullName: "Creative & Branding",
    tagline: "Kreator identitas visual, produksi media edukatif, dan pengelolaan komunikasi digital.",
    description:
      "Departemen Creative & Branding bertanggung jawab membangun citra positif organisasi melalui karya desain visual, tata kelola media sosial, infografis informatif, dan dokumentasi kreatif setiap kegiatan.",
    groupPhoto: "/Foto_Kabinet/CNB/CNB.jpg",
    featuredMembers: [
      {
        name: "Syahidah Asma Wardana",
        position: "Ketua Departemen",
        image: "/Foto_Kabinet/CNB/Syahidah Asma Wardana_Kadept.jpg",
      },
      {
        name: "Fathiyya Fitriani Refananda",
        position: "Sekretaris & Bendahara",
        image: "/Foto_Kabinet/CNB/Fathiyya Fitriani Refananda_Sekben.jpg",
      },
    ],
    allMembers: [
      {
        name: "Syahidah Asma Wardana",
        position: "Ketua Departemen",
        image: "/Foto_Kabinet/CNB/Syahidah Asma Wardana_Kadept.jpg",
      },
      {
        name: "Fathiyya Fitriani Refananda",
        position: "Sekretaris & Bendahara",
        image: "/Foto_Kabinet/CNB/Fathiyya Fitriani Refananda_Sekben.jpg",
      },
      {
        name: "Ghafara Putri Fitrian",
        position: "Staff Divisi Art-Feed",
        image: "/Foto_Kabinet/CNB/Ghafara Putri Fitrian_staff.jpg",
      },
      {
        name: "Siti Fayza Kamila",
        position: "Staff Divisi Visual Identity",
        image: "/Foto_Kabinet/CNB/Siti Fayza Kamila_Staff.jpg",
      },
      {
        name: "Shabrina Ramadhani Kireina Jasmine",
        position: "Staff Divisi Momentum",
        image: "/Foto_Kabinet/CNB/Shabrina Ramadhani Kireina Jasmine_staff.jpg",
      },
    ],
    proker: [
      {
        nama: "UPGRADING CREATIVE",
        pj: "Fathiyya Fitriani Refananda",
        description: "Pelatihan internal peningkatan kapasitas teknis tim kreatif dalam penguasaan tools UI/UX dan motion design.",
      },
      {
        nama: "VISUAL IDENTITY LAUNCH",
        pj: "Siti Fayza Kamila",
        description: "Perancangan dan peluncuran panduan identitas visual resmi kabinet untuk standarisasi publikasi.",
      },
      {
        nama: "ART-FEED & MOMENTUM",
        pj: "Ghafara Putri Fitrian",
        description: "Pengelolaan feed media sosial yang konsisten, estetik, dan sarat dengan wawasan edukasi teknologi.",
      },
    ],
  },

  unity: {
    slug: "unity",
    name: "Unity",
    fullName: "Sinergi & Hubungan",
    tagline: "Penghubung jejaring eksternal, perekat solidaritas internal, dan wadah aspirasi bersama.",
    description:
      "Departemen Unity mendedikasikan perannya untuk mempererat kekeluargaan antar angkatan, memfasilitasi komunikasi yang harmonis, serta menjalin kerja sama kemitraan strategis dengan entitas kampus maupun industri di luar universitas.",
    groupPhoto: "/Foto_Kabinet/Unity/UNITY.jpg",
    featuredMembers: [
      {
        name: "Saskia Ananda Putri",
        position: "Ketua Departemen",
        image: "/Foto_Kabinet/Unity/Saskia Ananda Putri_Kadept.jpg",
      },
      {
        name: "Athaya Nasywa",
        position: "Sekretaris & Bendahara",
        image: "/Foto_Kabinet/Unity/Athaya Nasywa_Sekben.jpg",
      },
    ],
    allMembers: [
      {
        name: "Saskia Ananda Putri",
        position: "Ketua Departemen",
        image: "/Foto_Kabinet/Unity/Saskia Ananda Putri_Kadept.jpg",
      },
      {
        name: "Athaya Nasywa",
        position: "Sekretaris & Bendahara",
        image: "/Foto_Kabinet/Unity/Athaya Nasywa_Sekben.jpg",
      },
      {
        name: "Abiyyurasiddhiya Ghulmy Pamungkas",
        position: "Staff Departemen",
        image: "/Foto_Kabinet/Unity/Abiyyurasiddhiya Ghulmy Pamungkas_Staff.jpg",
      },
      {
        name: "Raffi Putra Berlian",
        position: "Staff Departemen",
        image: "/Foto_Kabinet/Unity/Raffi Putra Berlian_Staff.jpg",
      },
      {
        name: "Chelsea Mayren Natashya",
        position: "Staff Departemen",
        image: "/Foto_Kabinet/Unity/Chelsea Mayren Natashya_Staff.jpg",
      },
      {
        name: "Nayla Shifa Aurelia",
        position: "Staff Departemen",
        image: "/Foto_Kabinet/Unity/Nayla Shifa Aurelia_staff.jpg",
      },
    ],
    proker: [
      {
        nama: "UNICARE & UNITALK",
        pj: "Nayla Shifa Aurelia",
        description: "Apresiasi prestasi anggota dan forum penjaringan aspirasi berkala mahasiswa.",
      },
      {
        nama: "EXPLORASION",
        pj: "Raffi Putra Berlian",
        description: "Kunjungan industri (Company Visit) dan studi banding bersama himpunan mahasiswa teknologi lainnya.",
      },
      {
        nama: "ARTESCAPE",
        pj: "Abiyyurasyiddhiya Ghulmy P.",
        description: "Malam keakraban internal untuk memperkuat ikatan emosional dan kolaborasi tim.",
      },
    ],
  },

  anov: {
    slug: "anov",
    name: "Anov",
    fullName: "Akademik & Inovasi",
    tagline: "Pilar penguatan kompetensi akademik, komunitas belajar inklusif, dan pendampingan lomba.",
    description:
      "Departemen Akademik & Inovasi (Anov) hadir sebagai support system pembelajaran mahasiswa melalui program asistensi sebaya, mentoring kompetisi data sains dan kecerdasan buatan, serta penyediaan modul kurikulum tambahan.",
    groupPhoto: "/Foto_Kabinet/Anov/ANOV.jpg",
    featuredMembers: [
      {
        name: "Bagas Heningswara",
        position: "Ketua Departemen",
        image: "/Foto_Kabinet/Anov/Bagas Heningswara_KaDept Anov.jpg",
      },
      {
        name: "Revana Ivanti Indriani",
        position: "Sekretaris & Bendahara",
        image: "/Foto_Kabinet/Anov/Revana Ivanti Indriani_Sekben Anov.jpg",
      },
    ],
    allMembers: [
      {
        name: "Bagas Heningswara",
        position: "Ketua Departemen",
        image: "/Foto_Kabinet/Anov/Bagas Heningswara_KaDept Anov.jpg",
      },
      {
        name: "Revana Ivanti Indriani",
        position: "Sekretaris & Bendahara",
        image: "/Foto_Kabinet/Anov/Revana Ivanti Indriani_Sekben Anov.jpg",
      },
      {
        name: "Syalwa Syaidah",
        position: "Staff Departemen",
        image: "/Foto_Kabinet/Anov/Syalwa Syaidah_Staff.jpg",
      },
      {
        name: "Siti Khodijah Nailah",
        position: "Staff Departemen",
        image: "/Foto_Kabinet/Anov/Siti Khodijah  Nailah_Staff.jpg",
      },
      {
        name: "Arifah Talitha Zahra",
        position: "Staff Departemen",
        image: "/Foto_Kabinet/Anov/Arifah Talitha Zahra_Staff.jpg",
      },
    ],
    proker: [
      {
        nama: "COMUSION & EDUSION",
        pj: "Bagas Heningswara",
        description: "Kelompok belajar rutin dan program asistensi persiapan UTS/UAS dengan metode peer tutoring.",
      },
      {
        nama: "COMPESION",
        pj: "Arifah Talitha Zahra",
        description: "Inkubasi dan mentoring intensif delegasi mahasiswa untuk kompetisi Kaggle, Gemastik, dan Satria Data.",
      },
    ],
  },

  fund: {
    slug: "fund",
    name: "Fund",
    fullName: "Fundraising & Partnership",
    tagline: "Pengelola kemandirian finansial, inkubasi bisnis kreatif, dan kemitraan sponsorship.",
    description:
      "Departemen Fundraising & Partnership mengelola pendanaan mandiri organisasi melalui penjualan merchandise resmi, produk kreatif bernilai tambah, serta menggalang kolaborasi kemitraan dan sponsorship yang saling menguntungkan.",
    groupPhoto: "/Foto_Kabinet/Fund/FUND.jpg",
    featuredMembers: [
      {
        name: "Muhammad Abrar Anggoro Putra",
        position: "Ketua Departemen",
        image: "/Foto_Kabinet/Fund/Muhammad Abrar Anggoro Putra_Kadpet.jpg",
      },
      {
        name: "Danish Hafid Wibisono",
        position: "Sekretaris & Bendahara",
        image: "/Foto_Kabinet/Fund/Danish Hafid Wibisono_Sekben.jpg",
      },
    ],
    allMembers: [
      {
        name: "Muhammad Abrar Anggoro Putra",
        position: "Ketua Departemen",
        image: "/Foto_Kabinet/Fund/Muhammad Abrar Anggoro Putra_Kadpet.jpg",
      },
      {
        name: "Danish Hafid Wibisono",
        position: "Sekretaris & Bendahara",
        image: "/Foto_Kabinet/Fund/Danish Hafid Wibisono_Sekben.jpg",
      },
      {
        name: "Muhammad Ridho Dwi Kuncoro",
        position: "Staff Departemen",
        image: "/Foto_Kabinet/Fund/Muhammad Ridho Dwi Kuncoro_Staff.jpg",
      },
      {
        name: "Dhirendra Abisatya Arundaya",
        position: "Staff Departemen",
        image: "/Foto_Kabinet/Fund/Dhirendra Abisatya Arundaya_Staff.jpg",
      },
      {
        name: "Thogianna Anggitouli Metanoia Sinaga",
        position: "Staff Departemen",
        image: "/Foto_Kabinet/Fund/Thogianna Anggitouli Metanoia Sinaga_Staff.jpg",
      },
    ],
    proker: [
      {
        nama: "ART-STORE",
        pj: "Thogianna Anggitouli Metanoia Sinaga",
        description: "Produksi dan penjualan merchandise resmi kabinet seperti jaket himpunan, t-shirt, lanyard, dan pin.",
      },
      {
        nama: "SPONZONE",
        pj: "Muhammad Abrar Anggoro Putra",
        description: "Penyusunan proposal kemitraan terpadu dan pencarian sponsor korporat untuk agenda besar organisasi.",
      },
    ],
  },
};

// Aliases for backward compatibility
departments["ristek"] = departments["restech"];
departments["edusion"] = departments["anov"];
departments["creative-branding"] = departments["cnb"];

export const departmentList = [
  departments.bph,
  departments.bp,
  departments.restech,
  departments.cnb,
  departments.unity,
  departments.anov,
  departments.fund,
];
