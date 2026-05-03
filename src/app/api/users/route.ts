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

// GET /api/users — list all users (admin only)
export async function GET(_req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Akses ditolak." }, { status: 403 });

  const db = createServerClient();
  const { data, error } = await db
    .from("users")
    .select("id, email, name, role, department, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ message: "Gagal mengambil data users." }, { status: 500 });
  }

  return NextResponse.json({ users: data });
}

// POST /api/users — create a new user account (admin only)
export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ message: "Bad request." }, { status: 400 });
  }

  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Akses ditolak." }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Bad request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const role = body.role === "admin" ? "admin" : "department";
  const department = typeof body.department === "string" ? body.department.trim() || null : null;

  // Input validation
  if (!email || !name || !password) {
    return NextResponse.json({ message: "Email, nama, dan password wajib diisi." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ message: "Format email tidak valid." }, { status: 400 });
  }

  if (password.length < 8) {
    return NextResponse.json({ message: "Password minimal 8 karakter." }, { status: 400 });
  }

  if (role === "department" && !department) {
    return NextResponse.json({ message: "Departemen wajib diisi untuk role department." }, { status: 400 });
  }

  const db = createServerClient();

  // Check email uniqueness
  const { data: existing } = await db
    .from("users")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (existing) {
    return NextResponse.json({ message: "Email sudah terdaftar." }, { status: 409 });
  }

  // Hash password
  const password_hash = await bcrypt.hash(password, 12);

  const { data: newUser, error } = await db
    .from("users")
    .insert({ email, password_hash, name, role, department })
    .select("id, email, name, role, department, created_at")
    .single();

  if (error) {
    return NextResponse.json({ message: "Gagal membuat akun." }, { status: 500 });
  }

  return NextResponse.json({ user: newUser }, { status: 201 });
}
