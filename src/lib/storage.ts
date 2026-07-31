import { supabase } from './supabase';

const BUCKET = 'media';

function extFor(file: File): string {
  const parts = file.name.split('.');
  const ext = parts.length > 1 ? parts.pop() : null;
  if (ext && /^[a-zA-Z0-9]+$/.test(ext)) return ext.toLowerCase();
  const map: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'image/svg+xml': 'svg',
  };
  return map[file.type] ?? 'bin';
}

export async function uploadMedia(file: File, folder: string): Promise<string> {
  if (!supabase) throw new Error('Database not configured');
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${extFor(file)}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function removeMedia(publicUrl: string): Promise<void> {
  if (!supabase) return;
  try {
    const url = new URL(publicUrl);
    const parts = url.pathname.split(`/${BUCKET}/`);
    const filePath = parts[1];
    if (!filePath) return;
    await supabase.storage.from(BUCKET).remove([filePath]);
  } catch {
    // best-effort cleanup; ignore parse / network failures
  }
}
