import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function stripHtml(html?: string | null): string {
  if (!html) return "";
  return html
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function isUserApprover(user: any): boolean {
  if (!user) return false;
  const uname = String(user.username || user.name || '').toLowerCase().trim();
  const dept = String(user.department || '').toLowerCase().trim();
  const role = String(user.role || '').toLowerCase().trim();

  // Explicit non-approver division accounts (including BPH)
  if (['bphsora', 'fundsora', 'anovsora', 'cnbsora', 'unitysora', 'bpsora'].includes(uname)) {
    return false;
  }
  if (['bph', 'badan pengurus harian', 'fund', 'anov', 'creative branding', 'cnb', 'unity', 'bp', 'badan pengawas'].includes(dept)) {
    return false;
  }

  // Explicit RESTECH / Master Admin approver accounts
  if (uname === 'restechsora' || uname === 'admin' || dept === 'ristek' || dept === 'restech') {
    return true;
  }

  return (role === 'admin' || dept === 'ristek' || dept === 'restech') && !['bph', 'fund', 'anov', 'cnb', 'unity', 'bp'].includes(dept);
}

// Alias for backward compatibility
export const isUserBPH = isUserApprover;
