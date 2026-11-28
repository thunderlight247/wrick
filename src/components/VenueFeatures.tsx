"use client";

import Image from "next/image";
import { useReveal } from "@/lib/useReveal";
import { accessibilityFeatures, business, eventCategories } from "@/data/venueData";

export default function VenueFeatures() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="venue"
      ref={ref}
      aria-labelledby="venue-heading"
      className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
        {/* Intro */}
        <div
          data-reveal
          className="flex flex-col justify-between rounded-3xl border border-neutral-200/60 bg-white/60 p-7 md:col-span-7 md:p-10"
        >
          <h2
            id="venue-heading"
            className="max-w-[16ch] text-4xl leading-[1.05] tracking-[-0.02em] md:text-[3.5rem]"
          >
            An enclosed lawn, set up your way
          </h2>
          <p className="mt-8 max-w-[38rem] text-[1.0625rem] leading-relaxed text-muted">
            The garden sits behind a walled boundary next to Don Bosco Primary
            School, so your guests have privacy and a level, open lawn to gather
            on. We raise canopy or stretch tents, lay out the seating and dress
            the tables before anyone arrives. Google reviewers mention the same
            two things most: it feels calm, and the restrooms are kept clean.
          </p>
        </div>

        {/* Tall garden photo */}
        <figure
          data-reveal
          className="relative min-h-[26rem] overflow-hidden rounded-3xl md:col-span-5 md:row-span-2 md:min-h-0"
        >
          <Image
            src="/images/garden-lawn.jpg"
            alt="The open garden lawn at Wrick with bamboo fencing and the restroom block"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
          <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl bg-paper/90 px-4 py-3 text-sm text-ink backdrop-blur-sm">
            The lawn before setup, with the guest restroom block on the right.
          </figcaption>
        </figure>

        {/* Accessibility */}
        <div
          data-reveal
          className="rounded-3xl bg-lawn-soft p-7 md:col-span-4 md:p-8"
        >
          <h3 className="text-2xl">Accessible for every guest</h3>
          <ul className="mt-6 space-y-4">
            {accessibilityFeatures.map(({ id, label, icon: Icon }) => (
              <li key={id} className="flex items-start gap-3 text-[0.9375rem]">
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-paper text-lawn">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="pt-1">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div
          data-reveal
          className="flex flex-col justify-between rounded-3xl border border-neutral-200/60 p-7 md:col-span-3 md:p-8"
        >
          <p className="font-display text-6xl leading-none tracking-[-0.03em] md:text-7xl">
            24h
          </p>
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted">
            {business.hours.label}. Early setup, late finishes and overnight
            teardown are all possible.
          </p>
        </div>

        {/* Reception photo */}
        <figure
          data-reveal
          className="relative min-h-[18rem] overflow-hidden rounded-3xl md:col-span-7 md:min-h-[22rem]"
        >
          <Image
            src="/images/reception-red.jpg"
            alt="Reception tables under white and red canopy tents with red chair sashes and gold underplates"
            fill
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover"
          />
        </figure>

        {/* Event types */}
        <div
          data-reveal
          className="rounded-3xl border border-neutral-200/60 p-7 md:col-span-5 md:p-8"
        >
          <h3 className="text-2xl">What people host here</h3>
          <dl className="mt-5 divide-y divide-neutral-200/60">
            {eventCategories.map(({ id, label, description, icon: Icon }) => (
              <div key={id} className="flex gap-4 py-4 first:pt-2 last:pb-0">
                <Icon className="mt-0.5 size-5 shrink-0 text-lawn" aria-hidden />
                <div>
                  <dt className="font-medium">{label}</dt>
                  <dd className="mt-1 text-[0.9375rem] leading-relaxed text-muted">
                    {description}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
