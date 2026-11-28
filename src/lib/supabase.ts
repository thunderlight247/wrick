/**
 * Supabase Storage connection point for guest photo uploads.
 *
 * The demo runs without Supabase. To go live:
 *   1. npm install @supabase/supabase-js
 *   2. Create a public (or signed-URL) bucket called "guest-photos".
 *   3. Fill NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and
 *      SUPABASE_BUCKET in .env.local (see .env.example).
 *   4. Replace the body of `uploadToStorage` with the commented block.
 *
 * Keep the service role key server-side only — this file is imported
 * exclusively by src/app/api/upload/route.ts.
 */

export const storageConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  bucket: process.env.SUPABASE_BUCKET ?? "guest-photos",
};

export const isStorageConfigured = () =>
  Boolean(storageConfig.url && storageConfig.serviceKey);

export type StoredPhoto = { path: string; publicUrl: string | null };

export async function uploadToStorage(
  file: File,
  eventCode: string
): Promise<StoredPhoto> {
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.\-_]/g, "-");
  const path = `${eventCode}/${Date.now()}-${safeName}`;

  if (!isStorageConfigured()) {
    // Demo mode: accept the file and report where it would be stored.
    return { path, publicUrl: null };
  }

  /*
  import { createClient } from "@supabase/supabase-js";

  const supabase = createClient(storageConfig.url, storageConfig.serviceKey, {
    auth: { persistSession: false },
  });

  const { error } = await supabase.storage
    .from(storageConfig.bucket)
    .upload(path, file, { contentType: file.type, upsert: false });

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(storageConfig.bucket).getPublicUrl(path);
  return { path, publicUrl: data.publicUrl };
  */

  return { path, publicUrl: null };
}
