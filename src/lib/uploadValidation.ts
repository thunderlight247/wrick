/**
 * Shared validation rules for guest photo uploads.
 * Used by the client (instant feedback) and the API route (authoritative check).
 */

export const UPLOAD_RULES = {
  maxFileBytes: 8 * 1024 * 1024, // 8 MB per photo
  maxFilesPerBatch: 12,
  acceptedTypes: ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"],
  acceptedExtensions: [".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"],
} as const;

export const ACCEPT_ATTR = [
  ...UPLOAD_RULES.acceptedTypes,
  ...UPLOAD_RULES.acceptedExtensions,
].join(",");

export type ValidationResult = { ok: true } | { ok: false; reason: string };

const extensionOf = (name: string) => {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i).toLowerCase() : "";
};

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateFileMeta(file: {
  name: string;
  type: string;
  size: number;
}): ValidationResult {
  const typeOk =
    (UPLOAD_RULES.acceptedTypes as readonly string[]).includes(file.type) ||
    // Some phones send HEIC with an empty MIME type, so fall back to the extension.
    (UPLOAD_RULES.acceptedExtensions as readonly string[]).includes(
      extensionOf(file.name)
    );

  if (!typeOk) {
    return {
      ok: false,
      reason: `${file.name} isn't a photo we can take. Use JPG, PNG, WebP or HEIC.`,
    };
  }
  if (file.size === 0) {
    return { ok: false, reason: `${file.name} is empty. Choose the photo again.` };
  }
  if (file.size > UPLOAD_RULES.maxFileBytes) {
    return {
      ok: false,
      reason: `${file.name} is ${formatBytes(file.size)}. The limit is ${formatBytes(
        UPLOAD_RULES.maxFileBytes
      )} per photo.`,
    };
  }
  return { ok: true };
}
