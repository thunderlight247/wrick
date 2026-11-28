"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  ImagePlus,
  LoaderCircle,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useReveal } from "@/lib/useReveal";
import { useLenis } from "@/components/SmoothScrollProvider";
import { buttonOutline, buttonPrimary } from "@/components/ui/buttonStyles";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/data/venueData";
import {
  ACCEPT_ATTR,
  UPLOAD_RULES,
  formatBytes,
  validateFileMeta,
} from "@/lib/uploadValidation";

gsap.registerPlugin(useGSAP);

export default function GalleryAndUpload() {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="border-t border-neutral-200/60">
      <Gallery />
      <GuestUpload />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

function Gallery() {
  const [filter, setFilter] = useState<"All" | GalleryCategory>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Placeholder photos that fail to load are dropped from the grid.
  const [broken, setBroken] = useState<string[]>([]);
  const gridRef = useRef<HTMLDivElement>(null);
  const headRef = useReveal<HTMLDivElement>();

  const items = useMemo(
    () =>
      galleryItems.filter(
        (g) => !broken.includes(g.id) && (filter === "All" || g.category === filter)
      ),
    [filter, broken]
  );

  // Fade the grid in whenever the filter changes (answers the visitor's action).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-tile]", {
          autoAlpha: 0,
          y: 12,
          duration: 0.45,
          ease: "power2.out",
          stagger: 0.04,
        });
      });
    },
    { scope: gridRef, dependencies: [filter] }
  );

  return (
    <div className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
      <div ref={headRef} className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h2
            id="gallery-heading"
            data-reveal
            className="text-4xl leading-[1.05] tracking-[-0.02em] md:text-[3.5rem]"
          >
            Set up on our lawn
          </h2>
          <p data-reveal className="mt-5 text-[1.0625rem] leading-relaxed text-muted">
            Photos marked “At Wrick” were taken in the garden. The rest are
            placeholders until more event photos are added.
          </p>
        </div>

        <div
          data-reveal
          role="group"
          aria-label="Filter photos"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0"
        >
          {galleryCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`min-h-10 shrink-0 rounded-full border px-4 text-sm transition-colors ${
                filter === c
                  ? "border-ink bg-ink text-paper"
                  : "border-neutral-300/80 hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div ref={gridRef} className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {items.map((item, i) => (
          <button
            key={item.id}
            data-tile
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-neutral-200/50 text-left"
            aria-label={`Open photo: ${item.alt}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              onError={() => setBroken((b) => (b.includes(item.id) ? b : [...b, item.id]))}
              className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <span className="absolute left-3 top-3 flex gap-1.5">
              <span className="rounded-full bg-paper/90 px-2.5 py-1 text-xs text-ink backdrop-blur-sm">
                {item.category}
              </span>
              {item.onSite && (
                <span className="rounded-full bg-lawn px-2.5 py-1 text-xs text-paper">At Wrick</span>
              )}
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          items={items}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}

function Lightbox({
  items,
  index,
  onChange,
  onClose,
}: {
  items: typeof galleryItems;
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];

  const prev = useCallback(
    () => onChange((index - 1 + items.length) % items.length),
    [index, items.length, onChange]
  );
  const next = useCallback(() => onChange((index + 1) % items.length), [index, items.length, onChange]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  // Basic swipe support for phones.
  const touchX = useRef<number | null>(null);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[60] flex flex-col bg-ink/95 text-paper"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-sm text-paper/70 tabular-nums">
          {index + 1} of {items.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex size-11 items-center justify-center rounded-full hover:bg-paper/10"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="relative flex-1" onClick={onClose}>
        <Image
          key={item.id}
          src={item.src}
          alt={item.alt}
          fill
          sizes="100vw"
          className="object-contain p-2 md:p-8"
          onClick={(e) => e.stopPropagation()}
        />
        <button
          type="button"
          aria-label="Previous photo"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 hover:bg-paper/20 md:inline-flex"
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 hover:bg-paper/20 md:inline-flex"
        >
          <ChevronRight className="size-6" />
        </button>
      </div>

      <p className="mx-auto max-w-2xl px-5 py-4 text-center text-sm leading-relaxed text-paper/80">
        {item.alt}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Guest photo upload                                                  */
/* ------------------------------------------------------------------ */

type Status = "ready" | "uploading" | "done" | "error";

type QueuedPhoto = {
  id: string;
  file: File;
  previewUrl: string;
  status: Status;
  message?: string;
};

function GuestUpload() {
  const ids = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [eventCode, setEventCode] = useState("");
  const [queue, setQueue] = useState<QueuedPhoto[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  // Release object URLs when the component unmounts.
  const queueRef = useRef(queue);
  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);
  useEffect(() => () => queueRef.current.forEach((q) => URL.revokeObjectURL(q.previewUrl)), []);

  const addFiles = (list: FileList | File[]) => {
    const incoming = Array.from(list);
    const problems: string[] = [];
    const accepted: QueuedPhoto[] = [];
    const room = UPLOAD_RULES.maxFilesPerBatch - queue.length;

    incoming.forEach((file, i) => {
      if (i >= room) {
        if (i === room) {
          problems.push(
            `You can add up to ${UPLOAD_RULES.maxFilesPerBatch} photos at a time. Upload these first, then add more.`
          );
        }
        return;
      }
      const result = validateFileMeta(file);
      if (!result.ok) {
        problems.push(result.reason);
        return;
      }
      accepted.push({
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        status: "ready",
      });
    });

    setErrors(problems);
    if (accepted.length) setQueue((q) => [...q, ...accepted]);
  };

  const remove = (id: string) =>
    setQueue((q) => {
      const target = q.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return q.filter((p) => p.id !== id);
    });

  const clearDone = () =>
    setQueue((q) => {
      q.filter((p) => p.status === "done").forEach((p) => URL.revokeObjectURL(p.previewUrl));
      return q.filter((p) => p.status !== "done");
    });

  const uploadAll = async () => {
    const pending = queue.filter((p) => p.status === "ready" || p.status === "error");
    if (!pending.length) return;
    setBusy(true);

    for (const photo of pending) {
      setQueue((q) => q.map((p) => (p.id === photo.id ? { ...p, status: "uploading", message: undefined } : p)));
      try {
        const body = new FormData();
        body.append("file", photo.file);
        body.append("eventCode", eventCode.trim() || "general");
        const res = await fetch("/api/upload", { method: "POST", body });
        const data = (await res.json().catch(() => ({}))) as { error?: string; message?: string };
        if (!res.ok) throw new Error(data.error ?? `Upload failed (${res.status}).`);
        setQueue((q) =>
          q.map((p) => (p.id === photo.id ? { ...p, status: "done", message: data.message } : p))
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : "Upload failed. Check your connection and try again.";
        setQueue((q) => q.map((p) => (p.id === photo.id ? { ...p, status: "error", message } : p)));
      }
    }
    setBusy(false);
  };

  const readyCount = queue.filter((p) => p.status === "ready" || p.status === "error").length;
  const doneCount = queue.filter((p) => p.status === "done").length;

  return (
    <div id="guest-moments" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 md:px-8 md:py-32">
      <div ref={ref} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 data-reveal className="text-3xl leading-tight tracking-[-0.015em] md:text-[2.75rem]">
            Share photos from your event
          </h2>
          <p data-reveal className="mt-4 text-[1.0625rem] leading-relaxed text-muted">
            Were you a guest at Wrick? Add the photos on your phone so the hosts
            get every angle of the day. Enter the event code from the welcome
            card if you have one.
          </p>
          <ul data-reveal className="mt-6 space-y-1.5 text-sm text-muted">
            <li>JPG, PNG, WebP or HEIC</li>
            <li>Up to {formatBytes(UPLOAD_RULES.maxFileBytes)} per photo</li>
            <li>Up to {UPLOAD_RULES.maxFilesPerBatch} photos at a time</li>
          </ul>
        </div>

        <div data-reveal className="lg:col-span-8">
          <label htmlFor={`${ids}-code`} className="text-sm font-medium">
            Event code <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id={`${ids}-code`}
            type="text"
            value={eventCode}
            maxLength={40}
            autoCapitalize="characters"
            placeholder="e.g. AMA-KOFI-2026"
            onChange={(e) => setEventCode(e.target.value.replace(/[^a-zA-Z0-9-]/g, "").toUpperCase())}
            className="mt-2 block min-h-12 w-full rounded-xl border border-neutral-200/80 bg-white/70 px-4 text-base tracking-wide focus:border-lawn focus:outline-none sm:max-w-xs"
          />

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
            }}
            className={`mt-5 flex flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-12 text-center transition-colors ${
              dragging ? "border-lawn bg-lawn-soft" : "border-neutral-300/80 bg-white/50"
            }`}
          >
            <ImagePlus className="size-8 text-lawn" aria-hidden />
            <p className="mt-4 font-medium">Drop photos here</p>
            <p className="mt-1 text-sm text-muted">or choose them from your phone or computer</p>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className={`${buttonOutline} mt-5`}
            >
              Choose photos
            </button>
            <input
              ref={inputRef}
              type="file"
              multiple
              accept={ACCEPT_ATTR}
              className="sr-only"
              tabIndex={-1}
              aria-hidden
              onChange={(e) => {
                if (e.target.files) addFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </div>

          {errors.length > 0 && (
            <ul role="alert" className="mt-4 space-y-2 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {errors.map((err) => (
                <li key={err} className="flex gap-2">
                  <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {err}
                </li>
              ))}
            </ul>
          )}

          {queue.length > 0 && (
            <>
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {queue.map((p) => (
                  <li key={p.id} className="group relative overflow-hidden rounded-2xl border border-neutral-200/60 bg-white">
                    {/* Local blob preview; next/image can't optimise object URLs. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.previewUrl} alt={`Preview of ${p.file.name}`} className="aspect-square w-full object-cover" />
                    <div className="flex items-center justify-between gap-2 px-3 py-2 text-xs">
                      <span className="truncate text-muted">{formatBytes(p.file.size)}</span>
                      <StatusLabel status={p.status} />
                    </div>
                    {p.message && p.status === "error" && (
                      <p className="px-3 pb-2 text-xs text-red-700">{p.message}</p>
                    )}
                    {p.status !== "uploading" && (
                      <button
                        type="button"
                        onClick={() => remove(p.id)}
                        aria-label={`Remove ${p.file.name}`}
                        className="absolute right-2 top-2 inline-flex size-9 items-center justify-center rounded-full bg-paper/90 text-ink opacity-100 backdrop-blur-sm transition-opacity md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={uploadAll}
                  disabled={busy || readyCount === 0}
                  className={buttonPrimary}
                >
                  {busy ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <Upload className="size-5" aria-hidden />}
                  {busy ? "Uploading…" : `Upload ${readyCount} ${readyCount === 1 ? "photo" : "photos"}`}
                </button>
                {doneCount > 0 && !busy && (
                  <button type="button" onClick={clearDone} className={buttonOutline}>
                    Clear uploaded
                  </button>
                )}
                <p aria-live="polite" className="text-sm text-muted">
                  {doneCount > 0 && `${doneCount} uploaded.`}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function StatusLabel({ status }: { status: Status }) {
  switch (status) {
    case "uploading":
      return (
        <span className="flex items-center gap-1 text-muted">
          <LoaderCircle className="size-3.5 animate-spin" aria-hidden /> Uploading
        </span>
      );
    case "done":
      return (
        <span className="flex items-center gap-1 text-lawn">
          <CircleCheck className="size-3.5" aria-hidden /> Uploaded
        </span>
      );
    case "error":
      return (
        <span className="flex items-center gap-1 text-red-700">
          <CircleAlert className="size-3.5" aria-hidden /> Failed
        </span>
      );
    default:
      return <span className="text-muted">Ready</span>;
  }
}
