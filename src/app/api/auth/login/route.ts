import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username dan password wajib diisi.' },
        { status: 400 }
      );
    }

    const cleanUsername = String(username).trim();
    const cleanPassword = String(password);

    // 2. Pre-configured division accounts & master admin
    const PRECONFIGURED_ACCOUNTS: Record<string, { pass: string; name: string; role: 'admin' | 'department'; dept: string }> = {
      restechsora: { pass: 'Restech270826!', name: 'Research & Technology (RESTECH)', role: 'admin', dept: 'Ristek' },
      bphsora: { pass: 'Bph270826!', name: 'Badan Pengurus Harian (BPH)', role: 'department', dept: 'BPH' },
      bpsora: { pass: 'Bp270826@', name: 'Badan Pengawas (BP)', role: 'department', dept: 'BP' },
      anovsora: { pass: 'Anov270826#', name: 'Education (ANOV)', role: 'department', dept: 'Anov' },
      cnbsora: { pass: 'Cnb270826$', name: 'Creative & Branding (CNB)', role: 'department', dept: 'Creative Branding' },
      unitysora: { pass: 'Unity270826%', name: 'Strategic Relations (UNITY)', role: 'department', dept: 'Unity' },
      fundsora: { pass: 'Fund270826&', name: 'Finance & Business (FUND)', role: 'department', dept: 'Fund' },
    };

    // 1. If Supabase is configured
    if (isSupabaseConfigured()) {
      // Method A: Check via RPC function if exists
      try {
        const { data: rpcData, error: rpcError } = await supabase.rpc('verify_admin_login', {
          p_username: cleanUsername,
          p_password: cleanPassword,
        });

        if (!rpcError && rpcData && rpcData.length > 0) {
          const user = rpcData[0];
          const isApprover = user.username === 'restechsora' || user.department === 'Ristek';
          const defaultInfo = PRECONFIGURED_ACCOUNTS[user.username] || {
            name: user.name || user.username,
            role: isApprover ? 'admin' : 'department',
            dept: user.department || 'Umum',
          };

          return NextResponse.json({
            success: true,
            user: {
              id: user.id,
              username: user.username,
              name: defaultInfo.name || user.name || user.username,
              role: isApprover ? 'admin' : 'department',
              department: defaultInfo.dept || user.department || 'Umum',
            },
          });
        }
      } catch {
        // RPC might not be created yet, proceed to table query
      }

      // Method B: Direct table query on 'admins'
      try {
        const { data: admin, error: dbError } = await supabase
          .from('admins')
          .select('id, username, password_hash, role, name, department')
          .eq('username', cleanUsername)
          .maybeSingle();

        if (dbError) {
          console.error('Supabase query error:', dbError);
        }

        if (admin && admin.password_hash) {
          const isMatch = await bcrypt.compare(cleanPassword, admin.password_hash);
          if (isMatch) {
            const isApprover = admin.username === 'restechsora' || admin.department === 'Ristek';
            const defaultInfo = PRECONFIGURED_ACCOUNTS[admin.username] || {
              name: admin.name || admin.username,
              role: isApprover ? 'admin' : 'department',
              dept: admin.department || 'Umum',
            };

            return NextResponse.json({
              success: true,
              user: {
                id: admin.id,
                username: admin.username,
                name: defaultInfo.name || admin.name || admin.username,
                role: isApprover ? 'admin' : 'department',
                department: defaultInfo.dept || admin.department || 'Umum',
              },
            });
          }
        }
      } catch (tableErr) {
        console.error('Table error:', tableErr);
      }
    }

    const matchedAccount = PRECONFIGURED_ACCOUNTS[cleanUsername];
    if (matchedAccount && matchedAccount.pass === cleanPassword) {
      return NextResponse.json({
        success: true,
        user: {
          id: `usr-${cleanUsername}`,
          username: cleanUsername,
          name: matchedAccount.name,
          role: matchedAccount.role,
          department: matchedAccount.dept,
        },
      });
    }

    return NextResponse.json(
      { error: 'Username atau password salah.' },
      { status: 401 }
    );
  } catch (error: unknown) {
    console.error('Login route error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan pada server saat autentikasi.' },
      { status: 500 }
    );
  }
}
