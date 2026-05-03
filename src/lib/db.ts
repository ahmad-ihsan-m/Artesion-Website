/**
 * Public data access helpers — uses the anon Supabase client
 * (respects RLS: only published posts, public department data)
 */
import { supabase } from "./supabase";

// ── Posts ──────────────────────────────────────────────────────────────────

export interface PublicPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image: string | null;
  type: "blog" | "news";
  author_name: string;
  department: string | null;
  created_at: string;
  updated_at: string;
}

export async function getPublishedPosts(options?: {
  type?: "blog" | "news";
  limit?: number;
}): Promise<PublicPost[]> {
  let query = supabase
    .from("posts")
    .select("id, title, slug, excerpt, cover_image, type, author_name, department, created_at, updated_at")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (options?.type) query = query.eq("type", options.type);
  if (options?.limit) query = query.limit(options.limit);

  const { data } = await query;
  return (data ?? []) as PublicPost[];
}

export async function getPostBySlug(slug: string): Promise<PublicPost | null> {
  const { data } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();
  return data as PublicPost | null;
}

// ── Departments ────────────────────────────────────────────────────────────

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

export async function getDepartments(): Promise<PublicDepartment[]> {
  const { data } = await supabase
    .from("departments")
    .select("id, name, full_name, slug, description, icon, color, head_name, member_count, photo_url")
    .order("name");
  return (data ?? []) as PublicDepartment[];
}

export async function getDepartmentBySlug(slug: string): Promise<PublicDepartment | null> {
  const { data } = await supabase
    .from("departments")
    .select("id, name, full_name, slug, description, icon, color, head_name, member_count, photo_url")
    .eq("slug", slug)
    .single();
  return data as PublicDepartment | null;
}

// ── Pengurus ───────────────────────────────────────────────────────────────

export interface PublicPengurus {
  id: string;
  name: string;
  position: string;
  department: string;
  photo_url: string | null;
}

export async function getAllPengurus(): Promise<PublicPengurus[]> {
  const { data } = await supabase
    .from("pengurus")
    .select("id, name, position, department, photo_url")
    .order('"order"');
  return (data ?? []) as PublicPengurus[];
}

export async function getPengurusByDept(deptSlug: string): Promise<PublicPengurus[]> {
  const { data } = await supabase
    .from("pengurus")
    .select("id, name, position, photo_url")
    .eq("department", deptSlug)
    .order('"order"');
  return (data ?? []) as PublicPengurus[];
}

// ── Program Kerja ──────────────────────────────────────────────────────────

export interface PublicProker {
  id: string;
  nama: string;
  pj: string;
  description: string | null;
}

export async function getProkerByDept(deptSlug: string): Promise<PublicProker[]> {
  const { data } = await supabase
    .from("program_kerja")
    .select("id, nama, pj, description")
    .eq("department_slug", deptSlug)
    .order('"order"');
  return (data ?? []) as PublicProker[];
}

// ── Org stats (for hero section) ───────────────────────────────────────────

export interface OrgStats {
  pengurusCount: number;
  departmentCount: number;
  publishedPostCount: number;
}

export async function getOrgStats(): Promise<OrgStats> {
  const [pengurusRes, deptRes, postRes] = await Promise.all([
    supabase.from("pengurus").select("id", { count: "exact", head: true }),
    supabase.from("departments").select("id", { count: "exact", head: true }),
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("status", "published"),
  ]);

  return {
    pengurusCount: pengurusRes.count ?? 31,
    departmentCount: deptRes.count ?? 7,
    publishedPostCount: postRes.count ?? 0,
  };
}
