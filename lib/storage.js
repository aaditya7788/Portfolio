import { getSupabaseClients } from './supabase';

export const MAX_UPLOAD_SIZE = 10 * 1024 * 1024;
export const PROJECT_IMAGES_BUCKET = 'project-images';
export const RESUMES_BUCKET = 'resumes';

export async function uploadFile(bucket, file, contentType = file.type) {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `${Date.now()}_${safeName}`;
  const { supabaseAdmin } = getSupabaseClients();
  const { error } = await supabaseAdmin.storage
    .from(bucket)
    .upload(filePath, Buffer.from(await file.arrayBuffer()), {
      contentType,
      upsert: false,
    });

  if (error) throw error;

  const { data } = supabaseAdmin.storage.from(bucket).getPublicUrl(filePath);
  return data.publicUrl;
}

export async function removeStoredFile(bucket, publicUrl) {
  let url;
  try {
    url = new URL(publicUrl);
  } catch {
    return;
  }

  const marker = `/${bucket}/`;
  const markerIndex = url.pathname.indexOf(marker);
  if (markerIndex === -1) return;

  const path = decodeURIComponent(url.pathname.slice(markerIndex + marker.length));
  if (path) {
    const { supabaseAdmin } = getSupabaseClients();
    const { error } = await supabaseAdmin.storage.from(bucket).remove([path]);
    if (error) throw error;
  }
}
