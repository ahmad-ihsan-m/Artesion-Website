import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { STATIC_POSTS } from '@/lib/data';
import { stripHtml } from '@/lib/utils';

export type PostStatus = 'pending' | 'approved' | 'rejected';

export interface CreatePostPayload {
  title: string;
  content: string;
  image_url?: string;
  division: string;
  author_name: string;
  slug?: string;
  type?: 'blog' | 'news' | 'infosion' | 'compesion' | 'riset' | 'prestasi';
  excerpt?: string;
}

export interface WorkflowPost {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  excerpt: string | null;
  image_url: string | null;
  cover_image?: string | null;
  division: string | null;
  department?: string | null;
  author_name: string;
  type: string;
  status: PostStatus;
  rejection_reason?: string | null;
  created_at: string;
  updated_at?: string;
}

// In-memory fallback state for mock / offline testing when Supabase credentials are not connected
let localMockWorkflowPosts: WorkflowPost[] = STATIC_POSTS.map((p, idx) => ({
  id: p.id || `mock-${idx + 1}`,
  title: p.title,
  slug: p.slug,
  content: p.content,
  excerpt: p.excerpt,
  image_url: p.cover_image,
  cover_image: p.cover_image,
  division: p.department || 'BPH',
  department: p.department || 'BPH',
  author_name: p.author_name,
  type: p.type || 'blog',
  status: 'approved', // Static posts default to approved
  created_at: p.created_at || new Date().toISOString(),
}));

/**
 * 1. SUBMIT ARTIKEL BARU (Divisi Lain / Non-BPH)
 * Otomatis menyimpan artikel ke database dengan status 'pending'.
 */
export async function submitNewPost(payload: CreatePostPayload): Promise<{ data: WorkflowPost | null; error: string | null }> {
  const generatedSlug = payload.slug || payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);
  const plainText = stripHtml(payload.content);
  const excerpt = payload.excerpt || (plainText.slice(0, 160) + (plainText.length > 160 ? '...' : ''));

  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('posts')
        .insert([
          {
            title: payload.title,
            slug: generatedSlug,
            content: payload.content,
            excerpt: excerpt,
            image_url: payload.image_url || null,
            cover_image: payload.image_url || null,
            division: payload.division,
            department: payload.division,
            author_name: payload.author_name,
            type: payload.type || 'blog',
            status: 'pending', // ALWAYS DEFAULT TO PENDING
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (err: any) {
      console.error('Supabase submitNewPost error:', err);
      return { data: null, error: err.message || 'Gagal menyimpan ke database Supabase' };
    }
  }

  // Local state fallback
  const newMockPost: WorkflowPost = {
    id: `post-${Date.now()}`,
    title: payload.title,
    slug: generatedSlug,
    content: payload.content,
    excerpt: excerpt,
    image_url: payload.image_url || null,
    cover_image: payload.image_url || null,
    division: payload.division,
    department: payload.division,
    author_name: payload.author_name,
    type: payload.type || 'blog',
    status: 'pending', // DEFAULT PENDING
    created_at: new Date().toISOString(),
  };

  localMockWorkflowPosts = [newMockPost, ...localMockWorkflowPosts];
  return { data: newMockPost, error: null };
}

/**
 * 2. FETCH ARTIKEL UNTUK DASHBOARD BPH (Admin Approver)
 * Mengambil artikel dengan opsi filter: 'all', 'pending', 'approved', 'rejected'
 */
export async function getPostsForBPHReview(statusFilter: 'all' | PostStatus = 'all'): Promise<WorkflowPost[]> {
  if (isSupabaseConfigured()) {
    try {
      const itemsMap = new Map<string, WorkflowPost>();

      // 1. Fetch from 'posts' table
      let postsQuery = supabase.from('posts').select('*').order('created_at', { ascending: false });
      if (statusFilter !== 'all') {
        postsQuery = postsQuery.eq('status', statusFilter);
      }
      const { data: postsData } = await postsQuery;
      if (postsData && Array.isArray(postsData)) {
        postsData.forEach((item: any) => {
          itemsMap.set(item.id, {
            id: item.id,
            title: item.title,
            slug: item.slug || item.id,
            content: item.content,
            excerpt: item.excerpt || (item.content ? stripHtml(item.content).slice(0, 160) + '...' : null),
            image_url: item.cover_image || item.image_url || null,
            cover_image: item.cover_image || item.image_url || null,
            division: item.division || item.department || 'Umum',
            department: item.division || item.department || 'Umum',
            author_name: item.author_name || 'Penulis',
            type: item.type || 'blog',
            status: (item.status as PostStatus) || 'pending',
            rejection_reason: item.rejection_reason || null,
            created_at: item.created_at,
            updated_at: item.updated_at || item.created_at,
          });
        });
      }

      // 2. Fetch from 'news' table
      let newsQuery = supabase.from('news').select('*').order('created_at', { ascending: false });
      if (statusFilter !== 'all') {
        newsQuery = newsQuery.eq('status', statusFilter);
      }
      const { data: newsData } = await newsQuery;
      if (newsData && Array.isArray(newsData)) {
        newsData.forEach((item: any) => {
          if (!itemsMap.has(item.id)) {
            itemsMap.set(item.id, {
              id: item.id,
              title: item.title,
              slug: item.id,
              content: item.content,
              excerpt: item.content ? stripHtml(item.content).slice(0, 160) + '...' : null,
              image_url: item.image_url || null,
              cover_image: item.image_url || null,
              division: item.division || 'Umum',
              department: item.division || 'Umum',
              author_name: item.author_name || 'Penulis',
              type: 'news',
              status: (item.status as PostStatus) || 'pending',
              rejection_reason: item.rejection_reason || null,
              created_at: item.created_at,
              updated_at: item.created_at,
            });
          }
        });
      }

      const allItems = Array.from(itemsMap.values()).sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );

      return allItems;
    } catch (err) {
      console.error('Supabase getPostsForBPHReview error:', err);
    }
  }

  // Local state fallback
  if (statusFilter === 'all') {
    return localMockWorkflowPosts;
  }
  return localMockWorkflowPosts.filter((p) => p.status === statusFilter);
}

/**
 * 3. APPROVE ARTIKEL (BPH Action)
 * Mengubah status artikel dari 'pending' menjadi 'approved' (otomatis langsung live di publik).
 */
export async function approvePostByBPH(id: string): Promise<{ success: boolean; error: string | null }> {
  if (isSupabaseConfigured()) {
    try {
      const now = new Date().toISOString();
      await Promise.allSettled([
        supabase
          .from('posts')
          .update({
            status: 'approved',
            rejection_reason: null,
            updated_at: now,
          })
          .eq('id', id),
        supabase
          .from('news')
          .update({
            status: 'approved',
            rejection_reason: null,
          })
          .eq('id', id),
      ]);

      return { success: true, error: null };
    } catch (err: any) {
      console.error('Supabase approvePost error:', err);
      return { success: false, error: err.message };
    }
  }

  // Local state fallback
  localMockWorkflowPosts = localMockWorkflowPosts.map((p) =>
    p.id === id ? { ...p, status: 'approved', rejection_reason: null } : p
  );
  return { success: true, error: null };
}

/**
 * 4. REJECT ARTIKEL (BPH Action)
 * Mengubah status artikel menjadi 'rejected' disertai catatan alasan penolakan.
 */
export async function rejectPostByBPH(id: string, reason: string): Promise<{ success: boolean; error: string | null }> {
  if (isSupabaseConfigured()) {
    try {
      const now = new Date().toISOString();
      await Promise.allSettled([
        supabase
          .from('posts')
          .update({
            status: 'rejected',
            rejection_reason: reason,
            updated_at: now,
          })
          .eq('id', id),
        supabase
          .from('news')
          .update({
            status: 'rejected',
            rejection_reason: reason,
          })
          .eq('id', id),
      ]);

      return { success: true, error: null };
    } catch (err: any) {
      console.error('Supabase rejectPost error:', err);
      return { success: false, error: err.message };
    }
  }

  // Local state fallback
  localMockWorkflowPosts = localMockWorkflowPosts.map((p) =>
    p.id === id ? { ...p, status: 'rejected', rejection_reason: reason } : p
  );
  return { success: true, error: null };
}

/**
 * 5. FETCH ARTIKEL PUBLIK (Frontend Publik)
 * Hanya mengambil artikel dengan status === 'approved'. Artikel pending/rejected tidak akan muncul.
 */
export async function getApprovedPublicPosts(options?: { limit?: number; type?: string }): Promise<WorkflowPost[]> {
  if (isSupabaseConfigured()) {
    try {
      let query = supabase
        .from('posts')
        .select('*')
        .eq('status', 'approved') // STRICTLY APPROVED ONLY
        .order('created_at', { ascending: false });

      if (options?.type) {
        query = query.eq('type', options.type);
      }
      if (options?.limit) {
        query = query.limit(options.limit);
      }

      const { data, error } = await query;
      if (error) throw error;
      return (data as WorkflowPost[]) || [];
    } catch (err) {
      console.error('Supabase getApprovedPublicPosts error:', err);
    }
  }

  // Local state fallback (filtered strictly approved)
  let results = localMockWorkflowPosts.filter((p) => p.status === 'approved');
  if (options?.type) {
    results = results.filter((p) => p.type === options.type);
  }
  if (options?.limit) {
    results = results.slice(0, options.limit);
  }
  return results;
}
