import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { signJWT, AUTH_COOKIE, type JWTPayload } from "@/lib/auth";
import { createServerClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  // Require JSON content type (CSRF guard)
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ message: "Bad request." }, { status: 400 });
  }

  let email: string, password: string;
  try {
    const body = await req.json();
    email = (body.email ?? "").trim().toLowerCase();
    password = body.password ?? "";
  } catch {
    return NextResponse.json({ message: "Bad request." }, { status: 400 });
  }

  if (!email || !password) {
    return NextResponse.json({ message: "Email dan password wajib diisi." }, { status: 400 });
  }

  const db = createServerClient();

  // Fetch user by email (parameterized query via Supabase SDK — no SQL injection risk)
  const { data: user, error } = await db
    .from("users")
    .select("id, email, password_hash, name, role, department")
    .eq("email", email)
    .single();

  if (error || !user) {
    // Use same error message regardless of whether email exists (prevent enumeration)
    return NextResponse.json({ message: "Email atau password salah." }, { status: 401 });
  }

  // Verify password hash (timing-safe via bcrypt)
  const passwordValid = await bcrypt.compare(password, user.password_hash);
  if (!passwordValid) {
    return NextResponse.json({ message: "Email atau password salah." }, { status: 401 });
  }

  // Sign JWT
  const jwtPayload: JWTPayload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role as "admin" | "department",
    department: user.department ?? null,
  };

  const token = await signJWT(jwtPayload);

  // Set httpOnly, SameSite=Lax cookie
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });

  return NextResponse.json({
    success: true,
    user: { name: user.name, role: user.role },
  });
}
