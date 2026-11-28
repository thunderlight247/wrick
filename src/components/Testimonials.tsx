"use client";

import { ExternalLink, Star } from "lucide-react";
import { useReveal } from "@/lib/useReveal";
import { buttonOutline, buttonPrimary } from "@/components/ui/buttonStyles";
import { business, testimonials } from "@/data/venueData";

function Stars({ value, size = "size-4" }: { value: number; size?: string }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} out of 5 stars`} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={`${size} ${i < Math.round(value) ? "fill-lawn text-lawn" : "fill-transparent text-neutral-300"}`}
        />
      ))}
    </span>
  );
}

export default function Testimonials() {
  const ref = useReveal<HTMLElement>();
  const hasSamples = testimonials.some((t) => t.isSample);

  return (
    <section
      id="reviews"
      ref={ref}
      aria-labelledby="reviews-heading"
      className="border-t border-neutral-200/60 bg-lawn-soft/60"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="reviews-heading" data-reveal className="text-3xl leading-tight tracking-[-0.015em] md:text-[2.75rem]">
            What guests say on Google
          </h2>
          <div data-reveal className="mt-8 flex items-end gap-4">
            <p className="font-display text-[5.5rem] leading-[0.85] tracking-[-0.04em]">
              {business.rating.value.toFixed(1)}
            </p>
            <div className="pb-1">
              <Stars value={business.rating.value} size="size-5" />
              <p className="mt-1.5 text-sm text-muted">out of {business.rating.best} on Google</p>
            </div>
          </div>
          <p data-reveal className="mt-6 max-w-sm text-[1.0625rem] leading-relaxed text-muted">
            {business.rating.summary}
          </p>
          <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={business.googleProfileUrl} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
              Read reviews on Google
              <ExternalLink className="size-4" aria-hidden />
            </a>
            <a href={business.googleProfileUrl} target="_blank" rel="noopener noreferrer" className={buttonOutline}>
              Leave a review
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <li
                key={t.id}
                data-reveal
                className={`flex flex-col justify-between rounded-3xl border border-neutral-200/60 bg-paper p-6 md:p-7 ${
                  i === 0 ? "md:row-span-2" : ""
                }`}
              >
                <figure>
                  <Stars value={t.rating} />
                  <blockquote
                    className={`mt-5 leading-snug ${
                      i === 0 ? "font-display text-[1.75rem] md:text-[2rem]" : "text-[1.0625rem] leading-relaxed"
                    }`}
                  >
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-muted">
                    {t.author}, {t.context.toLowerCase()}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          {hasSamples && (
            <p className="mt-4 text-xs text-muted">
              Sample reviews for this presentation. Replace them with real Google
              reviews (with the reviewers’ permission) before launch.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
