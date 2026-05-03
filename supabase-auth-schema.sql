-- ============================================
-- HIMA IF Website — Auth & Posts Schema
-- Run this AFTER supabase-schema.sql
-- Run in your Supabase SQL Editor
-- ============================================

-- ============================================
-- Users table (for custom auth with bcrypt)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT CHECK (role IN ('admin', 'department')) NOT NULL DEFAULT 'department',
  department TEXT,                      -- null for admin, department slug for department users
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- Posts table (blog + news unified)
-- ============================================
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  cover_image TEXT,
  type TEXT CHECK (type IN ('blog', 'news')) NOT NULL DEFAULT 'blog',
  author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  department TEXT,
  status TEXT CHECK (status IN ('draft', 'published')) NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- Row Level Security
-- ============================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Service role (used by server-side code) has full access
CREATE POLICY "Service role full access to users"
  ON users FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access to posts"
  ON posts FOR ALL USING (auth.role() = 'service_role');

-- Public can read published posts
CREATE POLICY "Public can read published posts from posts table"
  ON posts FOR SELECT USING (status = 'published');

-- ============================================
-- updated_at triggers
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER posts_updated_at
  BEFORE UPDATE ON posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- Seed: default admin account
-- Password: admin123 (change immediately after setup)
-- Hash generated with bcrypt, 12 rounds
-- To generate a new hash: use Node.js:
--   const bcrypt = require('bcryptjs');
--   console.log(bcrypt.hashSync('your-password', 12));
-- ============================================
-- INSERT INTO users (email, password_hash, name, role, department)
-- VALUES (
--   'admin@hima-if.ac.id',
--   '$2b$12$YOUR_BCRYPT_HASH_HERE',
--   'Admin HIMA IF',
--   'admin',
--   NULL
-- );
--
-- Example department user:
-- INSERT INTO users (email, password_hash, name, role, department)
-- VALUES (
--   'devsion@hima-if.ac.id',
--   '$2b$12$YOUR_BCRYPT_HASH_HERE',
--   'Departemen Devsion',
--   'department',
--   'devsion'
-- );
