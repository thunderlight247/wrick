"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Staggered entrance for grouped content. Mark children with
 * `data-reveal` inside the returned ref. Scoped to the container and
 * reverted automatically on unmount by useGSAP.
 */
export function useReveal<T extends HTMLElement = HTMLElement>({
  stagger = 0.07,
  y = 24,
  start = "top 80%",
}: { stagger?: number; y?: number; start?: string } = {}) {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      if (!items.length) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(items, {
          y,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger,
          scrollTrigger: { trigger: ref.current, start, once: true },
        });
      });
    },
    { scope: ref }
  );

  return ref;
}
