import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

// GET all news with optional status filter
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const statusParam = searchParams.get('status'); // e.g. 'approved', 'pending', 'all'

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ news: [] });
  }

  try {
    let query = supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false });

    if (statusParam && statusParam !== 'all') {
      query = query.eq('status', statusParam);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ news: data });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

// POST create or update news
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, title, content, image_url, division, author_name, status, rejection_reason } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Judul dan konten wajib diisi.' },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        success: true,
        news: {
          id: id || Date.now().toString(),
          title,
          content,
          image_url,
          division: division || 'Umum',
          author_name: author_name || 'Penulis',
          status: status || 'pending',
          rejection_reason: rejection_reason || null,
        },
      });
    }

    if (id) {
      // UPDATE
      const updateData: any = {
        title: title.trim(),
        content: content.trim(),
        image_url: image_url || null,
      };
      if (division) updateData.division = division;
      if (author_name) updateData.author_name = author_name;
      if (status) updateData.status = status;
      if (rejection_reason !== undefined) updateData.rejection_reason = rejection_reason;

      let { data, error } = await supabase
        .from('news')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      // Fallback if table does not have extended columns yet
      if (error) {
        console.warn('Initial update failed with:', error.message, '- Retrying with base columns');
        const fallbackRes = await supabase
          .from('news')
          .update({
            title: title.trim(),
            content: content.trim(),
            image_url: image_url || null,
          })
          .eq('id', id)
          .select()
          .single();
        data = fallbackRes.data;
        error = fallbackRes.error;
      }

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({ success: true, news: data });
    } else {
      const finalStatus = status || 'pending';
      const finalDivision = division || 'Umum';
      const finalAuthor = author_name || 'Penulis';

      let { data, error } = await supabase
        .from('news')
        .insert([
          {
            title: title.trim(),
            content: content.trim(),
            image_url: image_url || null,
            division: finalDivision,
            author_name: finalAuthor,
            status: finalStatus,
          },
        ])
        .select()
        .single();

      // Fallback if news table does not have author_name/division/status column yet
      if (error) {
        console.warn('Initial insert failed with:', error.message, '- Retrying with base columns');
        const fallbackRes = await supabase
          .from('news')
          .insert([
            {
              title: title.trim(),
              content: content.trim(),
              image_url: image_url || null,
            },
          ])
          .select()
          .single();
        data = fallbackRes.data;
        error = fallbackRes.error;
      }

      // Also sync to 'posts' table for complete workflow
      try {
        const slug = title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);
        await supabase
          .from('posts')
          .insert([
            {
              id: data?.id || undefined,
              title: title.trim(),
              slug: slug,
              content: content.trim(),
              image_url: image_url || null,
              cover_image: image_url || null,
              division: finalDivision,
              author_name: finalAuthor,
              status: finalStatus,
            },
          ]);
      } catch (postsErr) {
        console.warn('Sync to posts table optional error:', postsErr);
      }

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({ success: true, news: data, status: finalStatus });
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

// DELETE news
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID wajib disertakan.' }, { status: 400 });
    }

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('news').delete().eq('id', id);
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
