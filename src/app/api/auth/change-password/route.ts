import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, currentPassword, newPassword, isAdminReset } = body;

    if (!username || !newPassword) {
      return NextResponse.json(
        { error: 'Username dan Password baru wajib diisi.' },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: 'Password baru minimal harus 6 karakter.' },
        { status: 400 }
      );
    }

    const cleanUsername = String(username).trim();

    // If not admin reset, verify current password first
    if (!isAdminReset && currentPassword) {
      if (isSupabaseConfigured()) {
        try {
          const { data: userRecord } = await supabase
            .from('admins')
            .select('password_hash')
            .eq('username', cleanUsername)
            .maybeSingle();

          if (userRecord && userRecord.password_hash) {
            const isMatch = await bcrypt.compare(currentPassword, userRecord.password_hash);
            if (!isMatch) {
              return NextResponse.json(
                { error: 'Password lama Anda tidak sesuai.' },
                { status: 400 }
              );
            }
          }
        } catch (err) {
          console.error('Supabase current password verify error:', err);
        }
      }
    }

    // Hash the new password with bcrypt
    const newPasswordHash = await bcrypt.hash(newPassword, 10);

    // Update in Supabase
    if (isSupabaseConfigured()) {
      try {
        const { error: updateError } = await supabase
          .from('admins')
          .update({
            password_hash: newPasswordHash,
          })
          .eq('username', cleanUsername);

        if (updateError) {
          console.error('Supabase password update error:', updateError);
          return NextResponse.json(
            { error: updateError.message || 'Gagal mengubah password di database Supabase.' },
            { status: 500 }
          );
        }
      } catch (err: any) {
        console.error('Database update error:', err);
        return NextResponse.json(
          { error: err.message || 'Terjadi kesalahan saat update database.' },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: `Password untuk akun "${cleanUsername}" berhasil diperbarui!`,
    });
  } catch (error: any) {
    console.error('Change password route error:', error);
    return NextResponse.json(
      { error: error.message || 'Terjadi kesalahan pada server.' },
      { status: 500 }
    );
  }
}
