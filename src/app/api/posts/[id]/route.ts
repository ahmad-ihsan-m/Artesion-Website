import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyJWT, AUTH_COOKIE } from "@/lib/auth";
import { createServerClient } from "@/lib/supabase";

async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  if (!token) return null;
  return verifyJWT(token);
}

function sanitizeText(input: unknown): string {
  if (typeof input !== "string") return "";
  return input.replace(/<[^>]*>/g, "").trim();
}

// GET /api/posts/[id]
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Unauthorized." }, { status: 401 });

  const { id } = await params;
  const db = createServerClient();

  const { data: post, error } = await db
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !post) {
    return NextResponse.json({ message: "Post tidak ditemukan." }, { status: 404 });
  }

  // Department users can only view their own posts
  if (user.role === "department" && post.author_id !== user.sub) {
    return NextResponse.json({ message: "Akses ditolak." }, { status: 403 });
  }

  return NextResponse.json({ post });
}

// PUT /api/posts/[id]
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ message: "Bad request." }, { status: 400 });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Unauthorized." }, { status: 401 });

  const { id } = await params;
  const db = createServerClient();

  // Fetch existing post to verify ownership
  const { data: existing, error: fetchError } = await db
    .from("posts")
    .select("id, author_id")
    .eq("id", id)
    .single();

  if (fetchError || !existing) {
    return NextResponse.json({ message: "Post tidak ditemukan." }, { status: 404 });
  }

  // Department users can only edit their own posts
  if (user.role === "department" && existing.author_id !== user.sub) {
    return NextResponse.json({ message: "Akses ditolak." }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Bad request." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};

  if (body.title !== undefined) {
    const title = sanitizeText(body.title);
    if (!title) return NextResponse.json({ message: "Judul tidak boleh kosong." }, { status: 400 });
    updates.title = title;
  }

  if (body.excerpt !== undefined) updates.excerpt = sanitizeText(body.excerpt) || null;
  if (body.content !== undefined) updates.content = typeof body.content === "string" ? body.content.trim() : null;
  if (body.cover_image !== undefined) updates.cover_image = sanitizeText(body.cover_image) || null;

  if (body.type !== undefined) {
    updates.type = body.type === "news" ? "news" : "blog";
  }

  if (body.status !== undefined) {
    updates.status = body.status === "published" ? "published" : "draft";
  }

  const { data: updated, error: updateError } = await db
    .from("posts")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (updateError) {
    return NextResponse.json({ message: "Gagal memperbarui post." }, { status: 500 });
  }

  return NextResponse.json({ post: updated });
}

// DELETE /api/posts/[id]
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Unauthorized." }, { status: 401 });

  const { id } = await params;
  const db = createServerClient();

  // Fetch existing post to verify ownership
  const { data: existing, error: fetchError } = await db
    .from("posts")
    .select("id, author_id")
    .eq("id", id)
    .single();

  if (fetchError || !existing) {
    return NextResponse.json({ message: "Post tidak ditemukan." }, { status: 404 });
  }

  // Department users can only delete their own posts
  if (user.role === "department" && existing.author_id !== user.sub) {
    return NextResponse.json({ message: "Akses ditolak." }, { status: 403 });
  }

  const { error } = await db.from("posts").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ message: "Gagal menghapus post." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
