import { BlogPost, Materi, Department } from '@/types';

export const MOCK_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Workshop AI Research: Implementasi LLM untuk Mahasiswa Baru',
    slug: 'workshop-ai-research-2026',
    excerpt: 'Departemen Ristek Artesion mengadakan workshop intensif mengenai Large Language Models yang dihadiri mahasiswa AI angkatan 61.',
    content: `
## Inovasi di Ujung Jari

Workshop ini merupakan inisiatif Departemen Riset & Teknologi (Ristek) untuk memperkenalkan ekosistem AI modern kepada anggota baru Artesion.

## Materi Inti

Peserta mempelajari beberapa pilar utama:
1. **Prompt Engineering** - Teknik optimasi instruksi AI.
2. **Retrieval Augmented Generation (RAG)** - Menghubungkan LLM dengan data privat.
3. **Python for AI** - Dasar-dasar library PyTorch dan TensorFlow.

> "AI bukan menggantikan manusia, tapi manusia yang menggunakan AI akan menggantikan mereka yang tidak menggunakannya." — Ahmad Ihsan Maulana, Ketua Ristek
    `,
    cover_image: null,
    author_name: 'Tim Ristek Artesion',
    author_avatar: null,
    category: 'Riset AI',
    tags: ['AI', 'Research', 'LLM'],
    published: true,
    created_at: '2026-02-15T10:00:00Z',
    updated_at: '2026-02-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'Roadmap Menjadi Full-stack Developer di Tahun 2026',
    slug: 'roadmap-fullstack-2026',
    excerpt: 'Panduan lengkap penguasaan teknologi frontend dan backend menggunakan ekosistem Next.js, TypeScript, dan PostgreSQL.',
    content: `
## Mengapa Full-stack?

Menjadi Full-stack Developer memberikan fleksibilitas tinggi dalam membangun produk dari ide hingga tahap production secara mandiri.

## Tech Stack Rekomendasi

1. **Frontend**: Next.js 15, Tailwind CSS, dan Framer Motion.
2. **Backend**: Node.js dengan Server Actions atau ElysiaJS.
3. **Database**: PostgreSQL dengan Prisma atau Drizzle ORM.
4. **DevOps**: Docker dan Vercel/Biznet GIO untuk hosting.

Fokuslah pada fundamental JavaScript/TypeScript sebelum masuk ke framework yang lebih kompleks.
    `,
    cover_image: null,
    author_name: 'Ihsan Maulana',
    author_avatar: null,
    category: 'Development',
    tags: ['Fullstack', 'WebDev', 'Coding'],
    published: true,
    created_at: '2026-02-28T09:00:00Z',
    updated_at: '2026-02-28T09:00:00Z',
  },
  {
    id: '3',
    title: 'Artesion Raih Medali Emas di Pekan Ilmiah Mahasiswa 2026',
    slug: 'artesion-pimnas-2026',
    excerpt: 'Kolaborasi departemen Ristek dan Edusion berhasil membuahkan hasil manis di kancah nasional.',
    content: `
## Kebanggaan Keluarga AI

Mahasiswa program studi AI IPB University kembali mengukir prestasi gemilang melalui riset sistem deteksi penyakit tanaman berbasis computer vision.

Pencapaian ini membuktikan bahwa sinergi riset dan edukasi di internal Artesion berjalan dengan sangat baik.
    `,
    cover_image: null,
    author_name: 'Tim Humas Unity',
    author_avatar: null,
    category: 'Prestasi',
    tags: ['PIMNAS', 'AI', 'Prestasi'],
    published: true,
    created_at: '2026-01-20T14:00:00Z',
    updated_at: '2026-01-20T14:00:00Z',
  },
];

export const MOCK_MATERI: Materi[] = [
  {
    id: '1',
    title: 'Modul Dasar Kalkulus untuk AI',
    description: 'Materi dasar turunan dan integral yang diaplikasikan pada algoritma Gradient Descent.',
    file_url: '#',
    file_type: 'pdf',
    file_size: '3.5 MB',
    department: 'Edusion',
    category: 'Akademik',
    uploader_name: 'Bagas Heningswara',
    download_count: 156,
    created_at: '2026-02-10T08:00:00Z',
  },
  {
    id: '2',
    title: 'Panduan Riset Machine Learning',
    description: 'Langkah-langkah menyusun dataset dan melakukan validasi model AI.',
    file_url: '#',
    file_type: 'pdf',
    file_size: '5.2 MB',
    department: 'Riset & Teknologi',
    category: 'Riset AI',
    uploader_name: 'Ahmad Ihsan Maulana',
    download_count: 210,
    created_at: '2026-02-12T08:00:00Z',
  },
];

export const MOCK_DEPARTMENTS: Department[] = [
  { id: '1', name: 'BPH', slug: 'bph', description: 'Pusat manajemen strategis, administrasi, dan kebijakan organisasi.', icon: 'Shield', color: '#72A0C1', head_name: 'Irgi Setiawan', member_count: 6 },
  {
    id: '2',
    name: 'Ristek',
    slug: 'ristek',
    description: 'Departemen yang berfokus pada pengembangan riset kecerdasan buatan dan inovasi teknologi.',
    icon: 'Microscope',
    color: '#72A0C1',
    head_name: 'Ahmad Ihsan Maulana',
    member_count: 5,
  },
  { id: '3', name: 'Creative', slug: 'creative', description: 'Pengelola identitas visual dan konten kreatif media sosial Artesion.', icon: 'Palette', color: '#9BBFDB', head_name: 'Syahidah Asma Wardana', member_count: 5 },
  { id: '4', name: 'Edusion', slug: 'edusion', description: 'Pilar pengembangan akademik dan literasi AI bagi mahasiswa.', icon: 'BookOpen', color: '#72A0C1', head_name: 'Bagas Heningswara', member_count: 5 },
  { id: '5', name: 'Unity', slug: 'unity', description: 'Membangun hubungan internal antar angkatan dan relasi eksternal.', icon: 'Users', color: '#9BBFDB', head_name: 'Saskia Ananda Putri', member_count: 6 },
  { id: '6', name: 'Internal', slug: 'internal', description: 'Manajemen personalia dan pengawasan kinerja internal organisasi.', icon: 'Heart', color: '#72A0C1', head_name: 'Wanda Amaliyah', member_count: 5 },
  { id: '7', name: 'Fund', slug: 'fund', description: 'Pengelola dana usaha dan kemitraan strategis organisasi.', icon: 'Coins', color: '#9BBFDB', head_name: 'Muhammad Abrar Anggoro Putra', member_count: 5 },
];
