-- ==============================================================================
-- SKEMA LENGKAP WORKFLOW APPROVAL & AKUN DIVISI (SUPABASE / POSTGRESQL)
-- ==============================================================================

-- Aktifkan ekstensi pgcrypto untuk hashing password
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ------------------------------------------------------------------------------
-- 1. TABEL ADMINS / USERS (AKUN DIVISI & BPH)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Pastikan semua kolom yang dibutuhkan ada jika tabel sudah pernah dibuat sebelumnya
ALTER TABLE public.admins ADD COLUMN IF NOT EXISTS name TEXT;
ALTER TABLE public.admins ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'department';
ALTER TABLE public.admins ADD COLUMN IF NOT EXISTS department TEXT;
ALTER TABLE public.admins ADD COLUMN IF NOT EXISTS password_hash TEXT;

-- Hapus data akun lama jika ada untuk menghindari duplikasi saat insert
DELETE FROM public.admins WHERE username IN (
  'bphsora', 'bpsora', 'restechsora', 'anovsora', 'cnbsora', 'unitysora', 'fundsora'
);

-- Insert 7 Akun Divisi & BPH Kabinet Sora (RESTECH sebagai Admin Approver)
INSERT INTO public.admins (username, password_hash, name, role, department) VALUES
  ('restechsora', crypt('Restech270826!', gen_salt('bf', 10)), 'Research & Technology (RESTECH)', 'admin',      'Ristek'),
  ('bphsora',     crypt('Bph270826!', gen_salt('bf', 10)),     'Badan Pengurus Harian (BPH)',       'department', 'BPH'),
  ('bpsora',      crypt('Bp270826@', gen_salt('bf', 10)),      'Badan Pengawas (BP)',               'department', 'BP'),
  ('anovsora',    crypt('Anov270826#', gen_salt('bf', 10)),    'Education (ANOV)',                  'department', 'Anov'),
  ('cnbsora',     crypt('Cnb270826$', gen_salt('bf', 10)),     'Creative & Branding (CNB)',         'department', 'Creative Branding'),
  ('unitysora',   crypt('Unity270826%', gen_salt('bf', 10)),   'Strategic Relations (UNITY)',       'department', 'Unity'),
  ('fundsora',    crypt('Fund270826&', gen_salt('bf', 10)),    'Finance & Business (FUND)',         'department', 'Fund');

-- ------------------------------------------------------------------------------
-- 2. TABEL NEWS / POSTS (WORKFLOW APPROVAL ARTIKEL)
-- ------------------------------------------------------------------------------
-- A. Buat Tabel 'news' jika belum ada
CREATE TABLE IF NOT EXISTS public.news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Tambahkan kolom workflow ke tabel 'news'
ALTER TABLE public.news ADD COLUMN IF NOT EXISTS division TEXT DEFAULT 'Umum';
ALTER TABLE public.news ADD COLUMN IF NOT EXISTS author_name TEXT DEFAULT 'Penulis';
ALTER TABLE public.news ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending';
ALTER TABLE public.news ADD COLUMN IF NOT EXISTS rejection_reason TEXT;
ALTER TABLE public.news ADD COLUMN IF NOT EXISTS image_url TEXT;

-- B. Buat Tabel 'posts' jika belum ada
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  content TEXT NOT NULL,
  excerpt TEXT,
  image_url TEXT,
  cover_image TEXT,
  division TEXT NOT NULL DEFAULT 'Umum',
  author_name TEXT NOT NULL DEFAULT 'Penulis',
  type TEXT NOT NULL DEFAULT 'blog',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  rejection_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Tambahkan kolom workflow ke tabel 'posts' jika tabel sudah ada
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS division TEXT DEFAULT 'Umum';
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS author_name TEXT DEFAULT 'Penulis';
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending';
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS rejection_reason TEXT;
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS image_url TEXT;
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS cover_image TEXT;
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS type TEXT DEFAULT 'blog';

-- Buat Index performa
CREATE INDEX IF NOT EXISTS idx_posts_status ON public.posts(status);
CREATE INDEX IF NOT EXISTS idx_news_status ON public.news(status);

-- ------------------------------------------------------------------------------
-- 3. ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------------------------------------------
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

-- Reset policies lama
DROP POLICY IF EXISTS "Public can read approved posts" ON public.posts;
DROP POLICY IF EXISTS "Authenticated users can submit posts" ON public.posts;
DROP POLICY IF EXISTS "All authenticated users can manage posts" ON public.posts;
DROP POLICY IF EXISTS "Public can read approved news" ON public.news;
DROP POLICY IF EXISTS "All can manage news" ON public.news;
DROP POLICY IF EXISTS "Allow public read admins for login verification" ON public.admins;

-- Pasang Policy Baru
CREATE POLICY "Public can read approved posts" ON public.posts FOR SELECT USING (status = 'approved');
CREATE POLICY "All authenticated users can manage posts" ON public.posts FOR ALL TO public USING (true);

CREATE POLICY "Public can read approved news" ON public.news FOR SELECT USING (status = 'approved');
CREATE POLICY "All can manage news" ON public.news FOR ALL TO public USING (true);

CREATE POLICY "Allow public read admins for login verification" ON public.admins FOR SELECT TO public USING (true);

-- ------------------------------------------------------------------------------
-- 4. RPC FUNCTION UNTUK VERIFIKASI LOGIN
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION verify_admin_login(p_username TEXT, p_password TEXT)
RETURNS TABLE (
  id UUID,
  username TEXT,
  name TEXT,
  role TEXT,
  department TEXT
) LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  RETURN QUERY
  SELECT a.id, a.username, a.name, a.role, a.department
  FROM public.admins a
  WHERE a.username = p_username
    AND a.password_hash = crypt(p_password, a.password_hash);
END;
$$;

-- ------------------------------------------------------------------------------
-- 5. RELOAD POSTGREST SCHEMA CACHE (PENTING AGAR SUPABASE LANGSUNG MENGENAL KOLOM BARU)
-- ------------------------------------------------------------------------------
NOTIFY pgrst, 'reload schema';
