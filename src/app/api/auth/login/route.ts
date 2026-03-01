import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

// Demo credentials — replace with Supabase Auth in production
const DEMO_USERS = [
  { email: "admin@hima-if.ac.id", password: "hima2024", name: "Admin HIMA IF", role: "super_admin" },
  { email: "pengurus@hima-if.ac.id", password: "pengurus123", name: "Pengurus", role: "admin" },
];

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  const user = DEMO_USERS.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return NextResponse.json({ message: "Email atau password salah." }, { status: 401 });
  }

  // Set session cookie
  const cookieStore = await cookies();
  cookieStore.set("hima_session", JSON.stringify({ email: user.email, name: user.name, role: user.role }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });

  return NextResponse.json({ success: true, user: { name: user.name, role: user.role } });
}
