export interface PublicPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image: string | null;
  type: "blog" | "news" | "infosion" | "compesion" | "riset" | "prestasi";
  author_name: string;
  department: string | null;
  created_at: string;
  updated_at: string;
  category?: string;
  status?: "draft" | "published";
}

export interface PublicDepartment {
  id: string;
  name: string;
  full_name: string | null;
  slug: string;
  description: string | null;
  icon: string;
  color: string;
  head_name: string | null;
  member_count: number;
  photo_url: string | null;
}

export interface PublicPengurus {
  id: string;
  name: string;
  position: string;
  department: string;
  photo_url: string | null;
  period?: string;
  order?: number;
}

export interface PublicProker {
  id: string;
  department_slug: string;
  nama: string;
  pj: string;
  description: string | null;
  order?: number;
}

export interface OrgStats {
  pengurusCount: number;
  departmentCount: number;
  publishedPostCount: number;
}

// ── Static Departments Data ──────────────────────────────────────────────────
export const STATIC_DEPARTMENTS: PublicDepartment[] = [
  {
    id: "1",
    name: "BPH",
    full_name: "Badan Pengurus Harian",
    slug: "bph",
    description: "Inti penggerak organisasi yang bertanggung jawab atas manajemen administratif, keuangan, dan arah kebijakan strategis Artesion.",
    icon: "Shield",
    color: "#72A0C1",
    head_name: "Irgi Setiawan",
    member_count: 6,
    photo_url: null,
  },
  {
    id: "2",
    name: "BP",
    full_name: "Badan Pengawas",
    slug: "bp",
    description: "Bertugas mengawasi kinerja pengurus, mengevaluasi program kerja, dan memastikan seluruh aktivitas organisasi berjalan sesuai AD/ART.",
    icon: "Eye",
    color: "#F4A261",
    head_name: "Fildzah Wahyu Izzati",
    member_count: 6,
    photo_url: null,
  },
  {
    id: "3",
    name: "Ristek",
    full_name: "Riset & Teknologi",
    slug: "ristek",
    description: "Departemen yang berfokus pada pengembangan riset kecerdasan buatan, inovasi teknologi, dan penyediaan wawasan teknis bagi mahasiswa AI.",
    icon: "Microscope",
    color: "#72A0C1",
    head_name: "Ahmad Ihsan Maulana",
    member_count: 5,
    photo_url: null,
  },
  {
    id: "4",
    name: "Creative",
    full_name: "Creative Branding",
    slug: "creative-branding",
    description: "Bertanggung jawab atas visual identity Artesion, pengelolaan media sosial, serta produksi konten kreatif yang edukatif dan menarik.",
    icon: "Palette",
    color: "#9BBFDB",
    head_name: "Syahidah Asma Wardana",
    member_count: 5,
    photo_url: null,
  },
  {
    id: "5",
    name: "Unity",
    full_name: "Sinergi & Hubungan",
    slug: "unity",
    description: "Menjalin hubungan strategis dengan pihak eksternal serta membangun kolaborasi yang inklusif antar angkatan di internal Artesion.",
    icon: "Users",
    color: "#9BBFDB",
    head_name: "Saskia Ananda Putri",
    member_count: 6,
    photo_url: null,
  },
  {
    id: "6",
    name: "Edusion",
    full_name: "Edukasi & Literasi",
    slug: "edusion",
    description: "Pilar utama dalam pengembangan kompetensi akademik dan literasi AI melalui program pelatihan, mentoring, dan penyediaan materi belajar.",
    icon: "BookOpen",
    color: "#72A0C1",
    head_name: "Bagas Heningswara",
    member_count: 5,
    photo_url: null,
  },
  {
    id: "7",
    name: "Fund",
    full_name: "Fundraising & Partnership",
    slug: "fund",
    description: "Bertanggung jawab atas pengelolaan dana usaha organisasi serta membangun kemitraan strategis untuk mendukung finansial program kerja.",
    icon: "Coins",
    color: "#9BBFDB",
    head_name: "Muhammad Abrar Anggoro Putra",
    member_count: 5,
    photo_url: null,
  },
];

// ── Static Pengurus Data ─────────────────────────────────────────────────────
export const STATIC_PENGURUS: PublicPengurus[] = [
  // BPH
  { id: "p-1", name: "Irgi Setiawan", position: "Ketua Himpunan", department: "bph", photo_url: null, period: "2025/2026", order: 1 },
  { id: "p-2", name: "Muhammad Fathan", position: "Wakil Ketua Himpunan", department: "bph", photo_url: null, period: "2025/2026", order: 2 },
  { id: "p-3", name: "Aqila Begum Fahm Ara", position: "Sekretaris Umum 1", department: "bph", photo_url: null, period: "2025/2026", order: 3 },
  { id: "p-4", name: "Widya Aulianti", position: "Sekretaris Umum 2", department: "bph", photo_url: null, period: "2025/2026", order: 4 },
  { id: "p-5", name: "Aqilah Callysta Abygail Febyan", position: "Bendahara Umum 1", department: "bph", photo_url: null, period: "2025/2026", order: 5 },
  { id: "p-6", name: "Rachel Rehoboth Lumbantobing", position: "Bendahara Umum 2", department: "bph", photo_url: null, period: "2025/2026", order: 6 },

  // BP
  { id: "p-7", name: "Fildzah Wahyu Izzati", position: "Wakil Ketua Badan Pengawas", department: "bp", photo_url: null, period: "2025/2026", order: 1 },
  { id: "p-8", name: "Cornelius Bernard Harefa", position: "Staff Badan Pengawas", department: "bp", photo_url: null, period: "2025/2026", order: 2 },
  { id: "p-9", name: "Ar Rasyid Ibrahim Huwaidi", position: "Staff Badan Pengawas", department: "bp", photo_url: null, period: "2025/2026", order: 3 },
  { id: "p-10", name: "Ahmad Sauqhi Badrani", position: "Staff Badan Pengawas", department: "bp", photo_url: null, period: "2025/2026", order: 4 },
  { id: "p-11", name: "Okto Teguh Budi Santoso", position: "Staff Badan Pengawas", department: "bp", photo_url: "/Foto_Kabinet/BP/Octo_Staff.jpeg", period: "2025/2026", order: 5 },
  { id: "p-12", name: "Dzaki Aditya Nurtyahyadi", position: "Staff Badan Pengawas", department: "bp", photo_url: null, period: "2025/2026", order: 6 },

  // Ristek
  { id: "p-13", name: "Ahmad Ihsan Maulana", position: "Ketua Departemen", department: "ristek", photo_url: null, period: "2025/2026", order: 1 },
  { id: "p-14", name: "Ayunda Nugraheni Khoerunnisa", position: "Sekretaris & Bendahara", department: "ristek", photo_url: null, period: "2025/2026", order: 2 },
  { id: "p-15", name: "Razka Rafa Ramadhan", position: "Staff Divisi Data Research Squad", department: "ristek", photo_url: null, period: "2025/2026", order: 3 },
  { id: "p-16", name: "Carlos Jeffrin Joshua", position: "Staff Divisi Tech Insight", department: "ristek", photo_url: null, period: "2025/2026", order: 4 },
  { id: "p-17", name: "Jibril Alhafidz", position: "Staff Divisi Inovasion", department: "ristek", photo_url: "/Foto_Kabinet/Restech/Jibril Alhafidz_Staff.jpeg", period: "2025/2026", order: 5 },

  // Creative Branding
  { id: "p-18", name: "Syahidah Asma Wardana", position: "Ketua Departemen", department: "creative-branding", photo_url: null, period: "2025/2026", order: 1 },
  { id: "p-19", name: "Fathiyya Fitriani Refananda", position: "Sekretaris & Bendahara", department: "creative-branding", photo_url: null, period: "2025/2026", order: 2 },
  { id: "p-20", name: "Ghafara Putri Fitrian", position: "Staff Divisi Art-Feed", department: "creative-branding", photo_url: null, period: "2025/2026", order: 3 },
  { id: "p-21", name: "Siti Fayza Kamila", position: "Staff Divisi Visual Identity", department: "creative-branding", photo_url: null, period: "2025/2026", order: 4 },
  { id: "p-22", name: "Shabrina Ramadhani Kireina Jasmine", position: "Staff Divisi Momentum", department: "creative-branding", photo_url: null, period: "2025/2026", order: 5 },

  // Unity
  { id: "p-23", name: "Saskia Ananda Putri", position: "Ketua Departemen", department: "unity", photo_url: null, period: "2025/2026", order: 1 },
  { id: "p-24", name: "Athaya Nasywa", position: "Sekretaris & Bendahara", department: "unity", photo_url: null, period: "2025/2026", order: 2 },
  { id: "p-25", name: "Abiyyurasiddhiya Ghulmy Pamungkas", position: "Staff Departemen", department: "unity", photo_url: null, period: "2025/2026", order: 3 },
  { id: "p-26", name: "Raffi Putra Berlian", position: "Staff Departemen", department: "unity", photo_url: null, period: "2025/2026", order: 4 },
  { id: "p-27", name: "Chelsea Mayren Natashya", position: "Staff Departemen", department: "unity", photo_url: null, period: "2025/2026", order: 5 },
  { id: "p-28", name: "Nayla Shifa Aurelia", position: "Staff Departemen", department: "unity", photo_url: null, period: "2025/2026", order: 6 },

  // Edusion
  { id: "p-29", name: "Bagas Heningswara", position: "Ketua Departemen", department: "edusion", photo_url: null, period: "2025/2026", order: 1 },
  { id: "p-30", name: "Revana Ivanti Indriani", position: "Sekretaris & Bendahara", department: "edusion", photo_url: null, period: "2025/2026", order: 2 },
  { id: "p-31", name: "Syalwa Syaidah", position: "Staff Divisi", department: "edusion", photo_url: null, period: "2025/2026", order: 3 },
  { id: "p-32", name: "Siti Khodijah Nailah", position: "Staff Divisi", department: "edusion", photo_url: null, period: "2025/2026", order: 4 },
  { id: "p-33", name: "Arifah Talitha Zahra", position: "Staff Divisi Momentum", department: "edusion", photo_url: null, period: "2025/2026", order: 5 },

  // Fund
  { id: "p-34", name: "Muhammad Abrar Anggoro Putra", position: "Ketua Departemen", department: "fund", photo_url: null, period: "2025/2026", order: 1 },
  { id: "p-35", name: "Danish Hafid Wibisono", position: "Sekretaris & Bendahara", department: "fund", photo_url: null, period: "2025/2026", order: 2 },
  { id: "p-36", name: "Muhammad Ridho Dwi Kuncoro", position: "Staff Departemen", department: "fund", photo_url: null, period: "2025/2026", order: 3 },
  { id: "p-37", name: "Dhirendra Abisatya Arundaya", position: "Staff Departemen", department: "fund", photo_url: null, period: "2025/2026", order: 4 },
  { id: "p-38", name: "Thogianna Anggitouli Metanoia Sinaga", position: "Staff Departemen", department: "fund", photo_url: null, period: "2025/2026", order: 5 },
];

// ── Static Program Kerja Data ────────────────────────────────────────────────
export const STATIC_PROKER: PublicProker[] = [
  // BPH
  { id: "pr-1", department_slug: "bph", nama: "Welcoming Party", pj: "Aqilah Callysta Abygail Febyan", description: "Kegiatan penyambutan anggota baru untuk membangun kedekatan dan rasa kepemilikan terhadap organisasi.", order: 1 },
  { id: "pr-2", department_slug: "bph", nama: "Rapat Pimpinan", pj: "Muhammad Fathan", description: "Forum koordinasi antara ketua dan kepala departemen untuk membahas arah kebijakan dan evaluasi berkala.", order: 2 },
  { id: "pr-3", department_slug: "bph", nama: "Rapat General", pj: "Widya Aulianti", description: "Pertemuan rutin seluruh anggota Artesion untuk sinkronisasi program kerja antar departemen.", order: 3 },
  { id: "pr-4", department_slug: "bph", nama: "Masa Pengenalan Prodi AI", pj: "Irgi Setiawan", description: "Program edukatif untuk mengenalkan lingkungan akademik kepada mahasiswa baru.", order: 4 },
  { id: "pr-5", department_slug: "bph", nama: "Artificial Intelligence Challenge Festival", pj: "Aqila Begum Fahm Ara", description: "Kompetisi yang menantang kreativitas dalam pemecahan masalah menggunakan teknologi AI.", order: 5 },
  { id: "pr-6", department_slug: "bph", nama: "Farewell Party", pj: "Rachel Rehoboth Lumbantobing", description: "Acara pelepasan pengurus sebagai bentuk apresiasi atas dedikasi selama satu periode.", order: 6 },

  // BP
  { id: "pr-7", department_slug: "bp", nama: "Fungsi Legislatif", pj: "Hafidz Syadi Ismallah H.", description: "Terdiri dari penjaringan aspirasi, Musyawarah Kerja, pencerdasan legislasi, dan PEMIRA.", order: 1 },
  { id: "pr-8", department_slug: "bp", nama: "Fungsi Pengawasan", pj: "Fildzah Wahyu Izzati", description: "Laporan bulanan, Penilaian P2P, Penilaian BP, Survei Kinerja, serta Rapat Kerja Awal & Akhir Tahun.", order: 2 },

  // Ristek
  { id: "pr-9", department_slug: "ristek", nama: "INNOVASION", pj: "Jibril Alhafidz", description: "Mini PKM Challenge yang bertujuan untuk melatih mahasiswa dalam menyusun ide proyek, melakukan pitching, serta mempersiapkan proyek capstone secara lebih terarah.", order: 1 },
  { id: "pr-10", department_slug: "ristek", nama: "DATA RESEARCH SQUAD (DASHAD)", pj: "Razka Rafa Ramadhan", description: "Pembentukan tim riset spesialis yang berfokus eksplisit pada eksplorasi model AI, analisis Big Data, dan penulisan publikasi ilmiah.", order: 2 },
  { id: "pr-11", department_slug: "ristek", nama: "TECH INSIGHT", pj: "Carlos Jeffrin Joshua", description: "Publikasi konten edukasi (Microblog/Infografis) tentang tren AI terbaru.", order: 3 },
  { id: "pr-12", department_slug: "ristek", nama: "Website ARTESION", pj: "Ahmad Ihsan Maulana", description: "Pengembangan official website sebagai pusat informasi terintegrasi yang memuat profil kabinet dan showcase proyek anggota.", order: 4 },

  // Creative Branding
  { id: "pr-13", department_slug: "creative-branding", nama: "UPGRADING", pj: "Fathiyya Fitriani Refananda", description: "Program peningkatan kapasitas internal divisi kreatif dalam penguasaan tools desain.", order: 1 },
  { id: "pr-14", department_slug: "creative-branding", nama: "VISUAL IDENTITY LAUNCH", pj: "Siti Fayza Kamila", description: "Peluncuran identitas visual resmi kabinet.", order: 2 },
  { id: "pr-15", department_slug: "creative-branding", nama: "ART-FEED", pj: "Ghafara Putri Fitrian", description: "Pengelolaan feed media sosial yang estetik dan informatif.", order: 3 },
  { id: "pr-16", department_slug: "creative-branding", nama: "MOMENTUM", pj: "Shabrina Ramadhani Kireina Jasmine", description: "Produksi konten dokumentasi kreatif dan highlight kegiatan.", order: 4 },

  // Unity
  { id: "pr-17", department_slug: "unity", nama: "UNICARE", pj: "Nayla Shifa Aurelia", description: "Kegiatan Ulang Tahun dan Apresiasi Prestasi bagi seluruh anggota ARTESION dan Mahasiswa AI.", order: 1 },
  { id: "pr-18", department_slug: "unity", nama: "UNITALK", pj: "Chelsea Mayren Natashya", description: "Forum diskusi aspirasi mahasiswa AI yang akan dibahas bersama ARTESION.", order: 2 },
  { id: "pr-19", department_slug: "unity", nama: "UNILEAGUE", pj: "Abiyyurasyiddhiya Ghulmy P.", description: "Olahraga rutin yang diadakan untuk seluruh mahasiswa Kecerdasan Buatan.", order: 3 },
  { id: "pr-20", department_slug: "unity", nama: "Magang ARTESION", pj: "Chelsea Mayren Natashya", description: "Wadah belajar berorganisasi bagi mahasiswa AI tahun kedua.", order: 4 },
  { id: "pr-21", department_slug: "unity", nama: "Explorasion", pj: "Raffi Putra Berlian", description: "Company Visit dan Study Banding bersama organisasi lain di luar IPB.", order: 5 },
  { id: "pr-22", department_slug: "unity", nama: "ARTESCAPE", pj: "Abiyyurasyiddhiya Ghulmy P.", description: "Malam keakraban internal untuk mempererat hubungan antar anggota.", order: 6 },
  { id: "pr-23", department_slug: "unity", nama: "AI CUP", pj: "Raffi Putra Berlian", description: "Pertandingan olahraga dan kesenian internal antar angkatan Prodi AI.", order: 7 },

  // Edusion
  { id: "pr-24", department_slug: "edusion", nama: "COMUSION", pj: "Bagas Heningswara", description: "Klub belajar dan komunitas inklusif wadah diskusi topik coding, matematika AI, dan tren teknologi.", order: 1 },
  { id: "pr-25", department_slug: "edusion", nama: "EDUSION", pj: "Salwa Syaidah", description: "Program asistensi akademik sebaya menjelang UTS dan UAS menggunakan konsep peer-to-peer learning.", order: 2 },
  { id: "pr-26", department_slug: "edusion", nama: "Community", pj: "Siti Khodijah Nailah", description: "Kanal kurasi informasi terkait akademik, beasiswa, lomba, dan materi kuliah Artificial Intelligence.", order: 3 },
  { id: "pr-27", department_slug: "edusion", nama: "COMPESION", pj: "Arifah Talitha Zahra", description: "Pembentukan tim khusus untuk mengikuti kompetisi data seperti Kaggle, Gemastik, dan Satria Data.", order: 4 },

  // Fund
  { id: "pr-28", department_slug: "fund", nama: "ART-STORE", pj: "Thogianna Anggitouli Metanoia Sinaga", description: "Produksi dan distribusi merchandise resmi seperti jaket HIMA, lanyard, dan pin.", order: 1 },
  { id: "pr-29", department_slug: "fund", nama: "FINANCIAL DASHBOARD", pj: "Dhirendra Abisatya Arundaya", description: "Sistem pelaporan keuangan berkala yang merinci arus masuk dan keluar dana.", order: 2 },
  { id: "pr-30", department_slug: "fund", nama: "EDUPRENEUR", pj: "Muhammad Ridho Dwi Kuncoro", description: "Pengembangan dan penjualan produk edukasi digital berupa e-book pemrograman dasar.", order: 3 },
  { id: "pr-31", department_slug: "fund", nama: "SPONZONE", pj: "Muhammad Abrar Anggoro Putra", description: "Pencarian dan pengelolaan kerja sama sponsorship dengan mitra eksternal.", order: 4 },
];

import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export const STATIC_POSTS: PublicPost[] = [];

// ── Static Data Access Functions ─────────────────────────────────────────────

export async function getPublishedPosts(options?: {
  type?: string;
  limit?: number;
}): Promise<PublicPost[]> {
  if (isSupabaseConfigured()) {
    try {
      // 1. Check 'posts' table first (official workflow table)
      const { data: postsData, error: postsError } = await supabase
        .from('posts')
        .select('*')
        .eq('status', 'approved')
        .order('created_at', { ascending: false });

      if (!postsError && postsData && postsData.length > 0) {
        let mapped: PublicPost[] = postsData.map((item) => ({
          id: item.id,
          title: item.title,
          slug: item.slug || item.id,
          excerpt: item.excerpt || (item.content ? item.content.replace(/<[^>]*>?/gm, '').slice(0, 160) + '...' : null),
          content: item.content,
          cover_image: item.cover_image || item.image_url || null,
          type: (item.type || 'blog') as any,
          author_name: item.author_name || 'Admin Artesion',
          department: item.division || item.department || 'BPH',
          category: item.type === 'news' ? 'Berita' : 'Blog',
          status: 'published' as const,
          created_at: item.created_at,
          updated_at: item.updated_at || item.created_at,
        }));

        if (options?.type) {
          mapped = mapped.filter((p) => p.type === options.type);
        }
        if (options?.limit) {
          mapped = mapped.slice(0, options.limit);
        }
        return mapped;
      }

      // 2. Check 'news' table (filtered strictly by approved status)
      const { data: newsData, error: newsError } = await supabase
        .from('news')
        .select('*')
        .eq('status', 'approved')
        .order('created_at', { ascending: false });

      if (!newsError && newsData && newsData.length > 0) {
        let mapped: PublicPost[] = newsData.map((item) => ({
          id: item.id,
          title: item.title,
          slug: item.id,
          excerpt: item.content
            ? item.content.replace(/<[^>]*>?/gm, '').slice(0, 160) + '...'
            : null,
          content: item.content,
          cover_image: item.image_url || null,
          type: 'news' as const,
          author_name: item.author_name || 'Admin Artesion',
          department: item.division || 'BPH',
          category: 'Berita',
          status: 'published' as const,
          created_at: item.created_at,
          updated_at: item.created_at,
        }));

        if (options?.type) {
          mapped = mapped.filter((p) => p.type === options.type);
        }
        if (options?.limit) {
          mapped = mapped.slice(0, options.limit);
        }
        return mapped;
      }
    } catch (err) {
      console.error('Error fetching published posts from Supabase:', err);
    }
  }

  let list = STATIC_POSTS.filter((p) => p.status === 'published');
  if (options?.type) {
    list = list.filter((p) => p.type === options.type);
  }
  if (options?.limit) {
    list = list.slice(0, options.limit);
  }
  return list;
}

export async function getPostBySlug(slug: string): Promise<PublicPost | null> {
  if (isSupabaseConfigured()) {
    try {
      // 1. Try 'posts' table with status = 'approved'
      const { data: postData, error: postErr } = await supabase
        .from('posts')
        .select('*')
        .or(`slug.eq.${slug},id.eq.${slug}`)
        .eq('status', 'approved')
        .maybeSingle();

      if (!postErr && postData) {
        return {
          id: postData.id,
          title: postData.title,
          slug: postData.slug || postData.id,
          excerpt: postData.excerpt || (postData.content ? postData.content.replace(/<[^>]*>?/gm, '').slice(0, 160) + '...' : null),
          content: postData.content,
          cover_image: postData.cover_image || postData.image_url || null,
          type: (postData.type || 'blog') as any,
          author_name: postData.author_name || 'Admin Artesion',
          department: postData.division || postData.department || 'BPH',
          category: postData.type === 'news' ? 'Berita' : 'Blog',
          status: 'published' as const,
          created_at: postData.created_at,
          updated_at: postData.updated_at || postData.created_at,
        };
      }

      // 2. Try 'news' table with status = 'approved'
      const { data: newsData, error: newsErr } = await supabase
        .from('news')
        .select('*')
        .eq('id', slug)
        .eq('status', 'approved')
        .maybeSingle();

      if (!newsErr && newsData) {
        return {
          id: newsData.id,
          title: newsData.title,
          slug: newsData.id,
          excerpt: newsData.content
            ? newsData.content.replace(/<[^>]*>?/gm, '').slice(0, 160) + '...'
            : null,
          content: newsData.content,
          cover_image: newsData.image_url || null,
          type: 'news' as const,
          author_name: newsData.author_name || 'Admin Artesion',
          department: newsData.division || 'BPH',
          category: 'Berita',
          status: 'published' as const,
          created_at: newsData.created_at,
          updated_at: newsData.created_at,
        };
      }
    } catch (err) {
      console.error('Error fetching post by slug from Supabase:', err);
    }
  }

  const post = STATIC_POSTS.find((p) => p.slug === slug || p.id === slug);
  return post ?? null;
}

export async function getDepartments(): Promise<PublicDepartment[]> {
  return STATIC_DEPARTMENTS;
}

export async function getDepartmentBySlug(slug: string): Promise<PublicDepartment | null> {
  const dept = STATIC_DEPARTMENTS.find((d) => d.slug === slug);
  return dept ?? null;
}

export async function getAllPengurus(): Promise<PublicPengurus[]> {
  return STATIC_PENGURUS;
}

export async function getPengurusByDept(deptSlug: string): Promise<PublicPengurus[]> {
  return STATIC_PENGURUS.filter((p) => p.department === deptSlug);
}

export async function getProkerByDept(deptSlug: string): Promise<PublicProker[]> {
  return STATIC_PROKER.filter((p) => p.department_slug === deptSlug);
}

export async function getOrgStats(): Promise<OrgStats> {
  return {
    pengurusCount: STATIC_PENGURUS.length,
    departmentCount: STATIC_DEPARTMENTS.length,
    publishedPostCount: STATIC_POSTS.filter((p) => p.status === "published").length,
  };
}
