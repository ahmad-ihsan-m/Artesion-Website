import { BlogPost, Materi, Department } from "@/types";

export const MOCK_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Workshop Web Development: Mengenal Next.js 15 dan App Router",
    slug: "workshop-nextjs-2024",
    excerpt: "HIMA IF mengadakan workshop intensif Next.js yang dihadiri lebih dari 100 peserta dari berbagai angkatan.",
    content: `
## Latar Belakang

Workshop ini diadakan sebagai bagian dari program kerja Departemen PSDM untuk meningkatkan kompetensi teknis anggota HIMA IF dalam pengembangan web modern.

## Materi yang Dibahas

Dalam workshop ini, peserta mendapatkan pembekalan:

1. **Next.js 15 App Router** - Arsitektur terbaru dari Next.js dengan Server Components
2. **TypeScript Fundamentals** - Penulisan kode yang type-safe
3. **Tailwind CSS** - Styling utility-first yang modern
4. **Deployment ke Vercel** - CI/CD pipeline untuk aplikasi production

## Highlight Acara

Acara berlangsung selama dua hari penuh dengan format workshop hands-on. Setiap peserta langsung mempraktikkan materi dengan membangun proyek mini berupa website portofolio personal.

> "Workshop ini membuka wawasan saya tentang pengembangan web modern. Next.js App Router benar-benar mengubah cara kita membangun aplikasi web." — Peserta Workshop

## Kesimpulan

Workshop ini merupakan salah satu program kerja terbaik yang berhasil meningkatkan antusiasme anggota dalam dunia pengembangan web.
    `,
    cover_image: null,
    author_name: "Tim PSDM HIMA IF",
    author_avatar: null,
    category: "Event",
    tags: ["nextjs", "webdev", "workshop"],
    published: true,
    created_at: "2024-11-15T10:00:00Z",
    updated_at: "2024-11-15T10:00:00Z",
  },
  {
    id: "2",
    title: "Panduan Lengkap Persiapan Internship di Perusahaan Teknologi",
    slug: "panduan-internship-tech",
    excerpt: "Dari CV hingga technical interview, tips komprehensif dari alumni HIMA IF yang sudah berpengalaman.",
    content: `
## Mengapa Internship Penting?

Internship adalah jembatan antara dunia akademik dan dunia kerja nyata. Bagi mahasiswa Informatika, pengalaman magang di perusahaan teknologi bisa menjadi nilai tambah yang sangat signifikan.

## Langkah-Langkah Persiapan

### 1. Bangun Portfolio yang Kuat
Pastikan kamu memiliki minimal 3 proyek yang bisa dikunjungi secara online. Gunakan GitHub untuk menampilkan kode-kode terbaikmu.

### 2. Kuasai Data Structure & Algorithm
Sebagian besar perusahaan teknologi besar akan menguji kemampuan problem-solving melalui coding test. Platform seperti LeetCode dan HackerRank bisa membantumu berlatih.

### 3. Pelajari Sistem Design Dasar
Untuk posisi backend atau full-stack, pemahaman tentang database design, API design, dan scalability sangat penting.

## Tips Interview

- Lakukan riset mendalam tentang perusahaan yang dituju
- Siapkan pertanyaan yang cerdas untuk interviewer
- Latih communication skill dalam bahasa Inggris
- Tunjukkan antusiasme dan keinginan belajar yang tinggi
    `,
    cover_image: null,
    author_name: "Alumni HIMA IF",
    author_avatar: null,
    category: "Akademik",
    tags: ["internship", "karir", "tips"],
    published: true,
    created_at: "2024-11-10T09:00:00Z",
    updated_at: "2024-11-10T09:00:00Z",
  },
  {
    id: "3",
    title: "HIMA IF Raih Juara 1 Kompetisi UI/UX Nasional 2024",
    slug: "juara-uiux-nasional-2024",
    excerpt: "Tim mahasiswa Informatika berhasil membawa pulang piala pertama dalam ajang kompetisi desain UI/UX nasional.",
    content: `
## Pencapaian Luar Biasa

Tim HIMA IF yang terdiri dari tiga mahasiswa Informatika berhasil meraih Juara 1 dalam kompetisi UI/UX Design Challenge 2024 yang diikuti oleh lebih dari 200 tim dari seluruh Indonesia.

## Tentang Kompetisi

Kompetisi ini menantang peserta untuk merancang solusi digital untuk permasalahan nyata di bidang kesehatan. Tim HIMA IF mengajukan solusi berupa aplikasi pemantauan kesehatan mental khusus mahasiswa.

## Solusi yang Diajukan

Aplikasi bernama "MindSpace" ini dirancang dengan pendekatan:
- **User-centered design** yang memperhatikan kebutuhan mahasiswa
- **Gamifikasi** untuk meningkatkan engagement pengguna
- **Accessibility** yang memastikan aplikasi bisa digunakan oleh semua kalangan

## Pesan dari Tim

"Kemenangan ini bukan hanya milik kami bertiga, tapi milik seluruh HIMA IF yang selalu mendukung. Semoga pencapaian ini menginspirasi teman-teman lain untuk terus berkarya."
    `,
    cover_image: null,
    author_name: "Tim Humas",
    author_avatar: null,
    category: "Prestasi",
    tags: ["prestasi", "uiux", "kompetisi"],
    published: true,
    created_at: "2024-11-05T14:00:00Z",
    updated_at: "2024-11-05T14:00:00Z",
  },
];

export const MOCK_MATERI: Materi[] = [
  {
    id: "1",
    title: "Slide Kuliah Algoritma & Struktur Data — Pertemuan 1-7",
    description: "Materi lengkap dari pertemuan 1 hingga 7 mencakup array, linked list, stack, queue, dan tree.",
    file_url: "#",
    file_type: "pdf",
    file_size: "4.2 MB",
    department: "Akademik",
    category: "Algoritma & Struktur Data",
    uploader_name: "Admin Akademik",
    download_count: 342,
    created_at: "2024-10-20T08:00:00Z",
  },
  {
    id: "2",
    title: "Catatan Sistem Operasi — Ringkasan Chapter 1-5",
    description: "Ringkasan materi sistem operasi mulai dari proses manajemen, memori, hingga file system.",
    file_url: "#",
    file_type: "pdf",
    file_size: "2.8 MB",
    department: "Akademik",
    category: "Sistem Operasi",
    uploader_name: "Admin Akademik",
    download_count: 215,
    created_at: "2024-10-18T08:00:00Z",
  },
  {
    id: "3",
    title: "Template Proposal Program Kerja HIMA IF",
    description: "Template resmi untuk pengajuan proposal kegiatan dan program kerja departemen.",
    file_url: "#",
    file_type: "doc",
    file_size: "156 KB",
    department: "Organisasi",
    category: "Administrasi",
    uploader_name: "Sekretaris Umum",
    download_count: 98,
    created_at: "2024-10-15T08:00:00Z",
  },
  {
    id: "4",
    title: "Slide Basis Data — Entity Relationship Diagram",
    description: "Materi lengkap ERD, normalisasi database, dan SQL advanced queries.",
    file_url: "#",
    file_type: "ppt",
    file_size: "6.1 MB",
    department: "Akademik",
    category: "Basis Data",
    uploader_name: "Admin Akademik",
    download_count: 287,
    created_at: "2024-10-12T08:00:00Z",
  },
  {
    id: "5",
    title: "Panduan Lengkap Git & GitHub untuk Mahasiswa",
    description: "Dari git init hingga pull request, panduan praktis version control untuk proyek kuliah.",
    file_url: "#",
    file_type: "pdf",
    file_size: "3.5 MB",
    department: "Riset & Teknologi",
    category: "Tools & Development",
    uploader_name: "Kadep Riset & Tek",
    download_count: 456,
    created_at: "2024-10-10T08:00:00Z",
  },
  {
    id: "6",
    title: "Laporan Pertanggungjawaban HIMA IF 2023/2024",
    description: "LPJ resmi kepengurusan HIMA IF periode 2023/2024 mencakup semua program kerja.",
    file_url: "#",
    file_type: "pdf",
    file_size: "8.9 MB",
    department: "Organisasi",
    category: "Laporan Resmi",
    uploader_name: "Sekretaris Umum",
    download_count: 134,
    created_at: "2024-09-30T08:00:00Z",
  },
];

export const MOCK_DEPARTMENTS: Department[] = [
  { id: "1", name: "PSDM", slug: "psdm", description: "Pengembangan Sumber Daya Manusia bertanggung jawab atas program pelatihan, workshop, dan pengembangan kompetensi anggota HIMA IF.", icon: "Users", color: "#72A0C1", head_name: "Farhan Akbar", member_count: 12 },
  { id: "2", name: "Humas", slug: "humas", description: "Hubungan Masyarakat mengelola komunikasi eksternal, kerjasama, dan representasi HIMA IF kepada pihak luar.", icon: "Megaphone", color: "#9BBFDB", head_name: "Dewi Lestari", member_count: 10 },
  { id: "3", name: "Kominfo", slug: "kominfo", description: "Komunikasi & Informatika mengelola media sosial, desain grafis, dan publikasi konten digital HIMA IF.", icon: "Palette", color: "#72A0C1", head_name: "Reza Maulana", member_count: 14 },
  { id: "4", name: "Akademik", slug: "akademik", description: "Departemen Akademik mendukung kebutuhan studi anggota melalui bimbingan belajar, sharing materi, dan diskusi akademik.", icon: "BookOpen", color: "#9BBFDB", head_name: "Nadia Safitri", member_count: 11 },
  { id: "5", name: "Kesma", slug: "kesma", description: "Kesejahteraan Mahasiswa mengelola program beasiswa, kesehatan, dan kesejahteraan seluruh anggota HIMA IF.", icon: "Trophy", color: "#72A0C1", head_name: "Irfan Hakim", member_count: 9 },
  { id: "6", name: "Hublu", slug: "hublu", description: "Hubungan Luar menjalin kerjasama dan relasi strategis dengan organisasi, institusi, dan komunitas di luar kampus.", icon: "Globe", color: "#9BBFDB", head_name: "Layla Amara", member_count: 8 },
  { id: "7", name: "Riset & Tek", slug: "riset-tek", description: "Riset & Teknologi mendorong inovasi melalui penelitian, hackathon, dan pengembangan proyek teknologi mahasiswa.", icon: "Wrench", color: "#72A0C1", head_name: "Dimas Setiawan", member_count: 13 },
  { id: "8", name: "Kewirausahaan", slug: "kewirausahaan", description: "Departemen Kewirausahaan memfasilitasi program inkubasi bisnis dan pengembangan jiwa wirausaha mahasiswa.", icon: "Zap", color: "#9BBFDB", head_name: "Cindy Permata", member_count: 10 },
];
