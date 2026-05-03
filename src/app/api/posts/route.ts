import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyJWT, AUTH_COOKIE } from "@/lib/auth";
import { createServerClient } from "@/lib/supabase";
import { slugify } from "@/lib/utils";

// Helper: get current user from JWT cookie
async function getCurrentUser(req: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  if (!token) return null;
  return verifyJWT(token);
}

// Sanitize text to prevent XSS stored content
function sanitizeText(input: unknown): string {
  if (typeof input !== "string") return "";
  // Strip HTML tags from fields that shouldn't contain HTML
  return input.replace(/<[^>]*>/g, "").trim();
}

// GET /api/posts — list posts
// Admin: all posts. Department: only their own posts.
export async function GET(req: NextRequest) {
  const user = await getCurrentUser(req);
  if (!user) return NextResponse.json({ message: "Unauthorized." }, { status: 401 });

  const db = createServerClient();
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type"); // "blog" | "news" | null (all)
  const status = searchParams.get("status"); // "draft" | "published" | null (all)

  let query = db
    .from("posts")
    .select("id, title, slug, excerpt, type, author_id, author_name, department, status, created_at, updated_at")
    .order("created_at", { ascending: false });

  // Department users can only see their own posts
  if (user.role === "department") {
    query = query.eq("author_id", user.sub);
  }

  if (type) query = query.eq("type", type);
  if (status) query = query.eq("status", status);

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ message: "Gagal mengambil data posts." }, { status: 500 });
  }

  return NextResponse.json({ posts: data });
}

// POST /api/posts — create a post
export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ message: "Bad request." }, { status: 400 });
  }

  const user = await getCurrentUser(req);
  if (!user) return NextResponse.json({ message: "Unauthorized." }, { status: 401 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Bad request." }, { status: 400 });
  }

  const title = sanitizeText(body.title);
  if (!title) {
    return NextResponse.json({ message: "Judul wajib diisi." }, { status: 400 });
  }

  const type = body.type === "news" ? "news" : "blog";
  const status = body.status === "published" ? "published" : "draft";

  // Generate unique slug from title
  const baseSlug = slugify(title);
  const db = createServerClient();

  // Ensure slug uniqueness
  let slug = baseSlug;
  let suffix = 0;
  while (true) {
    const { data: existing } = await db
      .from("posts")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    if (!existing) break;
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }

  const excerpt = sanitizeText(body.excerpt);
  // Content may contain HTML (rich text); stored as-is, sanitized on display
  const content = typeof body.content === "string" ? body.content.trim() : "";
  const cover_image = sanitizeText(body.cover_image);

  const { data, error } = await db
    .from("posts")
    .insert({
      title,
      slug,
      excerpt: excerpt || null,
      content: content || null,
      cover_image: cover_image || null,
      type,
      author_id: user.sub,
      author_name: user.name,
      department: user.department,
      status,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ message: "Gagal membuat post." }, { status: 500 });
  }

  return NextResponse.json({ post: data }, { status: 201 });
}
