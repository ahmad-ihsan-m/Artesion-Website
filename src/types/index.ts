export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  author_name: string;
  author_avatar: string | null;
  category: string;
  tags: string[];
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Materi {
  id: string;
  title: string;
  description: string;
  file_url: string;
  file_type: "pdf" | "ppt" | "doc" | "other";
  file_size: string;
  department: string;
  category: string;
  uploader_name: string;
  download_count: number;
  created_at: string;
}

export interface Pengurus {
  id: string;
  name: string;
  position: string;
  department: string;
  photo_url: string | null;
  linkedin_url: string | null;
  email: string | null;
  period: string;
  order: number;
}

export interface Department {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  head_name: string;
  member_count: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "super_admin" | "admin" | "editor";
  department: string | null;
  avatar_url: string | null;
}

// Auth system types
export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "department";
  department: string | null;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image: string | null;
  type: "blog" | "news";
  author_id: string;
  author_name: string;
  department: string | null;
  status: "draft" | "published";
  created_at: string;
  updated_at: string;
}
