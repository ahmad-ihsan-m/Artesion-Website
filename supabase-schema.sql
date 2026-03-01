-- ============================================
-- HIMA IF Website — Supabase Schema
-- Run this in your Supabase SQL Editor
-- ============================================

-- Blog Posts
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  cover_image TEXT,
  author_name TEXT NOT NULL DEFAULT 'Admin',
  author_avatar TEXT,
  category TEXT NOT NULL DEFAULT 'Berita',
  tags TEXT[] DEFAULT '{}',
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Materi/Dokumen
CREATE TABLE IF NOT EXISTS materi (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT NOT NULL,
  file_type TEXT CHECK (file_type IN ('pdf', 'ppt', 'doc', 'other')) DEFAULT 'pdf',
  file_size TEXT,
  department TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Umum',
  uploader_name TEXT NOT NULL DEFAULT 'Admin',
  download_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pengurus (Board Members)
CREATE TABLE IF NOT EXISTS pengurus (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  position TEXT NOT NULL,
  department TEXT NOT NULL,
  photo_url TEXT,
  linkedin_url TEXT,
  email TEXT,
  period TEXT NOT NULL DEFAULT '2024/2025',
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin Users
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT CHECK (role IN ('super_admin', 'admin', 'editor')) DEFAULT 'editor',
  department TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Department Info
CREATE TABLE IF NOT EXISTS departments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT DEFAULT 'Users',
  color TEXT DEFAULT '#72A0C1',
  head_name TEXT,
  member_count INTEGER DEFAULT 0
);

-- ============================================
-- Row Level Security (RLS)
-- ============================================

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE materi ENABLE ROW LEVEL SECURITY;
ALTER TABLE pengurus ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;

-- Public read access for published posts
CREATE POLICY "Public can read published posts"
  ON blog_posts FOR SELECT
  USING (published = true);

-- Public read access for materi
CREATE POLICY "Public can read materi"
  ON materi FOR SELECT USING (true);

-- Public read access for pengurus
CREATE POLICY "Public can read pengurus"
  ON pengurus FOR SELECT USING (true);

-- Public read access for departments
CREATE POLICY "Public can read departments"
  ON departments FOR SELECT USING (true);

-- Admin full access (service role bypasses RLS)
CREATE POLICY "Service role full access to blog_posts"
  ON blog_posts FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access to materi"
  ON materi FOR ALL USING (auth.role() = 'service_role');

-- ============================================
-- Download counter function
-- ============================================
CREATE OR REPLACE FUNCTION increment_download_count(materi_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE materi SET download_count = download_count + 1 WHERE id = materi_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- Updated_at trigger for blog_posts
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================
-- Storage Buckets (run via Supabase Dashboard)
-- ============================================
-- 1. Create bucket: "materi" (private, 50MB limit)
-- 2. Create bucket: "blog-images" (public, 5MB limit)
-- 3. Create bucket: "avatars" (public, 2MB limit)
