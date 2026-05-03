-- ============================================
-- HIMA IF Website — Departments & Org Data
-- Run AFTER supabase-schema.sql
-- ============================================

-- Extend departments table with additional columns
ALTER TABLE departments ADD COLUMN IF NOT EXISTS full_name TEXT;
ALTER TABLE departments ADD COLUMN IF NOT EXISTS photo_url TEXT;

-- ============================================
-- Program Kerja table
-- ============================================
CREATE TABLE IF NOT EXISTS program_kerja (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  department_slug TEXT NOT NULL,
  nama TEXT NOT NULL,
  pj TEXT NOT NULL,
  description TEXT,
  "order" INTEGER DEFAULT 0
);

ALTER TABLE program_kerja ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read program_kerja"
  ON program_kerja FOR SELECT USING (true);

CREATE POLICY "Service role full access to program_kerja"
  ON program_kerja FOR ALL USING (auth.role() = 'service_role');

-- ============================================
-- Seed Departments
-- ============================================
INSERT INTO departments (name, full_name, slug, description, icon, color, head_name, member_count)
VALUES
  ('BPH',     'Badan Pengurus Harian',         'bph',              'Inti penggerak organisasi yang bertanggung jawab atas manajemen administratif, keuangan, dan arah kebijakan strategis Artesion.',          'Shield',     '#72A0C1', 'Irgi Setiawan',                  6),
  ('BP',      'Badan Pengawas',                 'bp',               'Bertugas mengawasi kinerja pengurus, mengevaluasi program kerja, dan memastikan seluruh aktivitas organisasi berjalan sesuai AD/ART.',   'Eye',        '#F4A261', 'Fildzah Wahyu Izzati',           6),
  ('Ristek',  'Riset & Teknologi',              'ristek',           'Departemen yang berfokus pada pengembangan riset kecerdasan buatan, inovasi teknologi, dan penyediaan wawasan teknis bagi mahasiswa AI.', 'Microscope', '#72A0C1', 'Ahmad Ihsan Maulana',            5),
  ('Creative','Creative Branding',              'creative-branding','Bertanggung jawab atas visual identity Artesion, pengelolaan media sosial, serta produksi konten kreatif yang edukatif dan menarik.',    'Palette',    '#9BBFDB', 'Syahidah Asma Wardana',          5),
  ('Unity',   'Sinergi & Hubungan',             'unity',            'Menjalin hubungan strategis dengan pihak eksternal serta membangun kolaborasi yang inklusif antar angkatan di internal Artesion.',        'Users',      '#9BBFDB', 'Saskia Ananda Putri',            6),
  ('Edusion', 'Edukasi & Literasi',             'edusion',          'Pilar utama dalam pengembangan kompetensi akademik dan literasi AI melalui program pelatihan, mentoring, dan penyediaan materi belajar.', 'BookOpen',   '#72A0C1', 'Bagas Heningswara',              5),
  ('Fund',    'Fundraising & Partnership',      'fund',             'Bertanggung jawab atas pengelolaan dana usaha organisasi serta membangun kemitraan strategis untuk mendukung finansial program kerja.',    'Coins',      '#9BBFDB', 'Muhammad Abrar Anggoro Putra',   5)
ON CONFLICT (slug) DO UPDATE SET
  name        = EXCLUDED.name,
  full_name   = EXCLUDED.full_name,
  description = EXCLUDED.description,
  icon        = EXCLUDED.icon,
  color       = EXCLUDED.color,
  head_name   = EXCLUDED.head_name,
  member_count= EXCLUDED.member_count;

-- ============================================
-- Seed Pengurus
-- ============================================
-- Clear existing data first (re-runnable)
TRUNCATE TABLE pengurus RESTART IDENTITY CASCADE;

INSERT INTO pengurus (name, position, department, period, "order") VALUES
  -- BPH
  ('Irgi Setiawan',                       'Ketua Himpunan',       'bph', '2025/2026', 1),
  ('Muhammad Fathan',                      'Wakil Ketua Himpunan', 'bph', '2025/2026', 2),
  ('Aqila Begum Fahm Ara',                 'Sekretaris Umum 1',    'bph', '2025/2026', 3),
  ('Widya Aulianti',                       'Sekretaris Umum 2',    'bph', '2025/2026', 4),
  ('Aqilah Callysta Abygail Febyan',       'Bendahara Umum 1',     'bph', '2025/2026', 5),
  ('Rachel Rehoboth Lumbantobing',         'Bendahara Umum 2',     'bph', '2025/2026', 6),
  -- BP
  ('Fildzah Wahyu Izzati',                 'Wakil Ketua Badan Pengawas', 'bp', '2025/2026', 1),
  ('Cornelius Bernard Harefa',             'Staff Badan Pengawas', 'bp', '2025/2026', 2),
  ('Ar Rasyid Ibrahim Huwaidi',            'Staff Badan Pengawas', 'bp', '2025/2026', 3),
  ('Ahmad Sauqhi Badrani',                 'Staff Badan Pengawas', 'bp', '2025/2026', 4),
  ('Okto Teguh Budi Santoso',              'Staff Badan Pengawas', 'bp', '2025/2026', 5),
  ('Dzaki Aditya Nurtyahyadi',             'Staff Badan Pengawas', 'bp', '2025/2026', 6),
  -- Ristek
  ('Ahmad Ihsan Maulana',                  'Ketua Departemen',              'ristek', '2025/2026', 1),
  ('Ayunda Nugraheni Khoerunnisa',         'Sekretaris & Bendahara',        'ristek', '2025/2026', 2),
  ('Razka Rafa Ramadhan',                  'Staff Divisi Data Research Squad', 'ristek', '2025/2026', 3),
  ('Carlos Jeffrin Joshua',                'Staff Divisi Tech Insight',     'ristek', '2025/2026', 4),
  ('Jibril Alhafidz',                      'Staff Divisi Inovasion',        'ristek', '2025/2026', 5),
  -- Creative Branding
  ('Syahidah Asma Wardana',                'Ketua Departemen',              'creative-branding', '2025/2026', 1),
  ('Fathiyya Fitriani Refananda',          'Sekretaris & Bendahara',        'creative-branding', '2025/2026', 2),
  ('Ghafara Putri Fitrian',                'Staff Divisi Art-Feed',         'creative-branding', '2025/2026', 3),
  ('Siti Fayza Kamila',                    'Staff Divisi Visual Identity',  'creative-branding', '2025/2026', 4),
  ('Shabrina Ramadhani Kireina Jasmine',   'Staff Divisi Momentum',         'creative-branding', '2025/2026', 5),
  -- Unity
  ('Saskia Ananda Putri',                  'Ketua Departemen',   'unity', '2025/2026', 1),
  ('Athaya Nasywa',                        'Sekretaris & Bendahara', 'unity', '2025/2026', 2),
  ('Abiyyurasiddhiya Ghulmy Pamungkas',    'Staff Departemen',   'unity', '2025/2026', 3),
  ('Raffi Putra Berlian',                  'Staff Departemen',   'unity', '2025/2026', 4),
  ('Chelsea Mayren Natashya',              'Staff Departemen',   'unity', '2025/2026', 5),
  ('Nayla Shifa Aurelia',                  'Staff Departemen',   'unity', '2025/2026', 6),
  -- Edusion
  ('Bagas Heningswara',                    'Ketua Departemen',       'edusion', '2025/2026', 1),
  ('Revana Ivanti Indriani',               'Sekretaris & Bendahara', 'edusion', '2025/2026', 2),
  ('Syalwa Syaidah',                       'Staff Divisi',           'edusion', '2025/2026', 3),
  ('Siti Khodijah Nailah',                 'Staff Divisi',           'edusion', '2025/2026', 4),
  ('Arifah Talitha Zahra',                 'Staff Divisi Momentum',  'edusion', '2025/2026', 5),
  -- Fund
  ('Muhammad Abrar Anggoro Putra',         'Ketua Departemen',   'fund', '2025/2026', 1),
  ('Danish Hafid Wibisono',                'Sekretaris & Bendahara', 'fund', '2025/2026', 2),
  ('Muhammad Ridho Dwi Kuncoro',           'Staff Departemen',   'fund', '2025/2026', 3),
  ('Dhirendra Abisatya Arundaya',          'Staff Departemen',   'fund', '2025/2026', 4),
  ('Thogianna Anggitouli Metanoia Sinaga', 'Staff Departemen',   'fund', '2025/2026', 5);

-- ============================================
-- Seed Program Kerja
-- ============================================
TRUNCATE TABLE program_kerja RESTART IDENTITY CASCADE;

INSERT INTO program_kerja (department_slug, nama, pj, description, "order") VALUES
  -- BPH
  ('bph', 'Welcoming Party',                     'Aqilah Callysta Abygail Febyan', 'Kegiatan penyambutan anggota baru untuk membangun kedekatan dan rasa kepemilikan terhadap organisasi.', 1),
  ('bph', 'Rapat Pimpinan',                      'Muhammad Fathan',                'Forum koordinasi antara ketua dan kepala departemen untuk membahas arah kebijakan dan evaluasi berkala.', 2),
  ('bph', 'Rapat General',                       'Widya Aulianti',                 'Pertemuan rutin seluruh anggota Artesion untuk sinkronisasi program kerja antar departemen.', 3),
  ('bph', 'Masa Pengenalan Prodi AI',            'Irgi Setiawan',                  'Program edukatif untuk mengenalkan lingkungan akademik kepada mahasiswa baru.', 4),
  ('bph', 'Artificial Intelligence Challenge Festival', 'Aqila Begum Fahm Ara',   'Kompetisi yang menantang kreativitas dalam pemecahan masalah menggunakan teknologi AI.', 5),
  ('bph', 'Farewell Party',                      'Rachel Rehoboth Lumbantobing',   'Acara pelepasan pengurus sebagai bentuk apresiasi atas dedikasi selama satu periode.', 6),
  -- BP
  ('bp', 'Fungsi Legislatif',                    'Hafidz Syadi Ismallah H.',       'Terdiri dari penjaringan aspirasi, Musyawarah Kerja, pencerdasan legislasi, dan PEMIRA.', 1),
  ('bp', 'Fungsi Pengawasan',                    'Fildzah Wahyu Izzati',           'Laporan bulanan, Penilaian P2P, Penilaian BP, Survei Kinerja, serta Rapat Kerja Awal & Akhir Tahun.', 2),
  -- Ristek
  ('ristek', 'INNOVASION',                       'Jibril Alhafidz',                'Mini PKM Challenge yang bertujuan untuk melatih mahasiswa dalam menyusun ide proyek, melakukan pitching, serta mempersiapkan proyek capstone secara lebih terarah.', 1),
  ('ristek', 'DATA RESEARCH SQUAD (DASHAD)',     'Razka Rafa Ramadhan',            'Pembentukan tim riset spesialis yang berfokus eksplisit pada eksplorasi model AI, analisis Big Data, dan penulisan publikasi ilmiah.', 2),
  ('ristek', 'TECH INSIGHT',                     'Carlos Jeffrin Joshua',          'Publikasi konten edukasi (Microblog/Infografis) tentang tren AI terbaru.', 3),
  ('ristek', 'Website ARTESION',                 'Ahmad Ihsan Maulana',            'Pengembangan official website sebagai pusat informasi terintegrasi yang memuat profil kabinet dan showcase proyek anggota.', 4),
  -- Creative Branding
  ('creative-branding', 'UPGRADING',             'Fathiyya Fitriani Refananda',    'Program peningkatan kapasitas internal divisi kreatif dalam penguasaan tools desain.', 1),
  ('creative-branding', 'VISUAL IDENTITY LAUNCH','Siti Fayza Kamila',              'Peluncuran identitas visual resmi kabinet.', 2),
  ('creative-branding', 'ART-FEED',              'Ghafara Putri Fitrian',          'Pengelolaan feed media sosial yang estetik dan informatif.', 3),
  ('creative-branding', 'MOMENTUM',              'Shabrina Ramadhani Kireina Jasmine', 'Produksi konten dokumentasi kreatif dan highlight kegiatan.', 4),
  -- Unity
  ('unity', 'UNICARE',                           'Nayla Shifa Aurelia',            'Kegiatan Ulang Tahun dan Apresiasi Prestasi bagi seluruh anggota ARTESION dan Mahasiswa AI.', 1),
  ('unity', 'UNITALK',                           'Chelsea Mayren Natashya',        'Forum diskusi aspirasi mahasiswa AI yang akan dibahas bersama ARTESION.', 2),
  ('unity', 'UNILEAGUE',                         'Abiyyurasyiddhiya Ghulmy P.',    'Olahraga rutin yang diadakan untuk seluruh mahasiswa Kecerdasan Buatan.', 3),
  ('unity', 'Magang ARTESION',                   'Chelsea Mayren Natashya',        'Wadah belajar berorganisasi bagi mahasiswa AI tahun kedua.', 4),
  ('unity', 'Explorasion',                       'Raffi Putra Berlian',            'Company Visit dan Study Banding bersama organisasi lain di luar IPB.', 5),
  ('unity', 'ARTESCAPE',                         'Abiyyurasyiddhiya Ghulmy P.',    'Malam keakraban internal untuk mempererat hubungan antar anggota.', 6),
  ('unity', 'AI CUP',                            'Raffi Putra Berlian',            'Pertandingan olahraga dan kesenian internal antar angkatan Prodi AI.', 7),
  -- Edusion
  ('edusion', 'COMUSION',                        'Bagas Heningswara',              'Klub belajar dan komunitas inklusif wadah diskusi topik coding, matematika AI, dan tren teknologi.', 1),
  ('edusion', 'EDUSION',                         'Salwa Syaidah',                  'Program asistensi akademik sebaya menjelang UTS dan UAS menggunakan konsep peer-to-peer learning.', 2),
  ('edusion', 'Community',                       'Siti Khodijah Nailah',           'Kanal kurasi informasi terkait akademik, beasiswa, lomba, dan materi kuliah Artificial Intelligence.', 3),
  ('edusion', 'COMPESION',                       'Arifah Talitha Zahra',           'Pembentukan tim khusus untuk mengikuti kompetisi data seperti Kaggle, Gemastik, dan Satria Data.', 4),
  -- Fund
  ('fund', 'ART-STORE',                          'Thogianna Anggitouli Metanoia Sinaga', 'Produksi dan distribusi merchandise resmi seperti jaket HIMA, lanyard, dan pin.', 1),
  ('fund', 'FINANCIAL DASHBOARD',                'Dhirendra Abisatya Arundaya',    'Sistem pelaporan keuangan berkala yang merinci arus masuk dan keluar dana.', 2),
  ('fund', 'EDUPRENEUR',                         'Muhammad Ridho Dwi Kuncoro',     'Pengembangan dan penjualan produk edukasi digital berupa e-book pemrograman dasar.', 3),
  ('fund', 'SPONZONE',                           'Muhammad Abrar Anggoro Putra',   'Pencarian dan pengelolaan kerja sama sponsorship dengan mitra eksternal.', 4);
