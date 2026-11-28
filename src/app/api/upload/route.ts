import { NextResponse, type NextRequest } from "next/server";
import { clientKey, rateLimit } from "@/lib/rateLimit";
import { validateFileMeta } from "@/lib/uploadValidation";
import { isStorageConfigured, uploadToStorage } from "@/lib/supabase";

export const runtime = "nodejs";

/** 20 photos per minute per IP — generous for a guest on a phone. */
const LIMIT = { limit: 20, windowMs: 60_000 };

/** Magic-byte check so a renamed non-image can't slip through. */
async function looksLikeImage(file: File): Promise<boolean> {
  const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
  const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
  const isWebp =
    String.fromCharCode(...head.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...head.slice(8, 12)) === "WEBP";
  const brand = String.fromCharCode(...head.slice(4, 12));
  const isHeic = brand.startsWith("ftyp") && /heic|heix|mif1|msf1|hevc/.test(brand);
  return isJpeg || isPng || isWebp || isHeic;
}

export async function POST(req: NextRequest) {
  // 1. Rate limit
  const rl = rateLimit(`upload:${clientKey(req.headers)}`, LIMIT);
  const headers = {
    "X-RateLimit-Limit": String(rl.limit),
    "X-RateLimit-Remaining": String(rl.remaining),
    "X-RateLimit-Reset": String(Math.ceil(rl.resetAt / 1000)),
  };
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many uploads in a short time. Wait a minute, then try again." },
      {
        status: 429,
        headers: { ...headers, "Retry-After": String(Math.ceil((rl.resetAt - Date.now()) / 1000)) },
      }
    );
  }

  // 2. Parse form data
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json(
      { error: "Send the photo as multipart form data in a field called “file”." },
      { status: 400, headers }
    );
  }

  const file = form.get("file");
  const rawCode = String(form.get("eventCode") ?? "general");
  const eventCode = rawCode.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 40).toLowerCase() || "general";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No photo was attached." }, { status: 400, headers });
  }

  // 3. Validate type, size and contents (same rules as the browser, enforced here)
  const meta = validateFileMeta(file);
  if (!meta.ok) {
    return NextResponse.json({ error: meta.reason }, { status: 415, headers });
  }
  if (!(await looksLikeImage(file))) {
    return NextResponse.json(
      { error: `${file.name} doesn't look like a photo. Choose a JPG, PNG, WebP or HEIC file.` },
      { status: 415, headers }
    );
  }

  // 4. Store — Supabase Storage when configured, otherwise demo mode
  try {
    const stored = await uploadToStorage(file, eventCode);
    return NextResponse.json(
      {
        ok: true,
        path: stored.path,
        url: stored.publicUrl,
        demo: !isStorageConfigured(),
        message: isStorageConfigured() ? "Uploaded." : "Received (demo mode — not stored).",
      },
      { status: 201, headers }
    );
  } catch (err) {
    console.error("[upload] storage error", err);
    return NextResponse.json(
      { error: "The photo couldn't be saved. Try again in a moment." },
      { status: 502, headers }
    );
  }
}

export function GET() {
  return NextResponse.json({ error: "Use POST to upload a photo." }, { status: 405 });
}
