"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Accessibility, Clock, MapPin, Star } from "lucide-react";
import AnchorLink from "@/components/ui/AnchorLink";
import SplitWords from "@/components/ui/SplitWords";
import { buttonOutline, buttonPrimary } from "@/components/ui/buttonStyles";
import { business, heroImage } from "@/data/venueData";

gsap.registerPlugin(useGSAP);

const badges = [
  { icon: Clock, label: business.hours.short },
  { icon: Accessibility, label: "Wheelchair accessible" },
  { icon: MapPin, label: "Winneba, Central Region" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-hero-frame]", {
          clipPath: "inset(38% 30% 38% 30% round 999px)",
          duration: 1.6,
        })
          .from(
            "[data-hero-photo]",
            { scale: 1.25, duration: 1.8 },
            "<"
          )
          .from(
            "[data-word]",
            { yPercent: 110, duration: 1.1, stagger: 0.045 },
            "-=1.3"
          )
          .from(
            "[data-hero-fade]",
            { y: 14, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" },
            "-=0.7"
          );
      });

      // Gentle parallax on the photo as the hero leaves the viewport.
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        gsap.to("[data-hero-photo]", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      id="top"
      ref={root}
      className="relative isolate overflow-hidden pt-16 md:pt-[4.5rem]"
    >
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl grid-cols-1 gap-8 px-5 pb-10 pt-8 md:px-8 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-14">
        <div className="order-2 flex flex-col justify-end lg:order-1 lg:col-span-6 lg:pb-4">
          <h1 className="text-display text-ink">
            <SplitWords text="A quiet garden in Winneba for the days you’ll remember." />
          </h1>

          <p
            data-hero-fade
            className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted"
          >
            Weddings, receptions, corporate events, parties and funeral
            refreshments on an enclosed lawn, with styling and equipment rentals
            from the same team.
          </p>

          <div data-hero-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
            <AnchorLink href="#inquire" className={buttonPrimary}>
              Plan your event
            </AnchorLink>
            <AnchorLink href="#services" className={buttonOutline}>
              Explore rentals
            </AnchorLink>
          </div>

          <ul
            data-hero-fade
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-neutral-200/60 pt-6 text-sm text-ink"
          >
            {badges.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="size-4 text-lawn" aria-hidden />
                {label}
              </li>
            ))}
            <li className="flex items-center gap-2">
              <Star className="size-4 fill-lawn text-lawn" aria-hidden />
              {business.rating.value.toFixed(1)} on Google
            </li>
          </ul>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:self-stretch">
          <div
            data-hero-frame
            className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] lg:aspect-auto lg:h-full lg:min-h-[32rem]"
            style={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
          >
            <Image
              data-hero-photo
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_60%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
