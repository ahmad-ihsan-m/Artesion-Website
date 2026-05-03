import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { verifyJWT, AUTH_COOKIE } from "@/lib/auth";
import { createServerClient } from "@/lib/supabase";

async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  if (!token) return null;
  const user = await verifyJWT(token);
  if (!user || user.role !== "admin") return null;
  return user;
}

// PUT /api/users/[id] — update user (admin only)
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ message: "Bad request." }, { status: 400 });
  }

  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Akses ditolak." }, { status: 403 });

  const { id } = await params;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Bad request." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};

  if (body.name !== undefined) {
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!name) return NextResponse.json({ message: "Nama tidak boleh kosong." }, { status: 400 });
    updates.name = name;
  }

  if (body.role !== undefined) {
    updates.role = body.role === "admin" ? "admin" : "department";
  }

  if (body.department !== undefined) {
    updates.department = typeof body.department === "string" ? body.department.trim() || null : null;
  }

  if (body.password !== undefined) {
    const password = typeof body.password === "string" ? body.password : "";
    if (password.length < 8) {
      return NextResponse.json({ message: "Password minimal 8 karakter." }, { status: 400 });
    }
    updates.password_hash = await bcrypt.hash(password, 12);
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ message: "Tidak ada data yang diubah." }, { status: 400 });
  }

  const db = createServerClient();
  const { data, error } = await db
    .from("users")
    .update(updates)
    .eq("id", id)
    .select("id, email, name, role, department, created_at")
    .single();

  if (error) {
    return NextResponse.json({ message: "Gagal memperbarui user." }, { status: 500 });
  }

  return NextResponse.json({ user: data });
}

// DELETE /api/users/[id] — delete user (admin only)
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Akses ditolak." }, { status: 403 });

  const { id } = await params;

  // Prevent admin from deleting themselves
  if (id === admin.sub) {
    return NextResponse.json({ message: "Tidak dapat menghapus akun sendiri." }, { status: 400 });
  }

  const db = createServerClient();
  const { error } = await db.from("users").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ message: "Gagal menghapus user." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
