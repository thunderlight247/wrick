"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import AnchorLink from "@/components/ui/AnchorLink";
import { buttonPrimary } from "@/components/ui/buttonStyles";
import { business, navLinks } from "@/data/venueData";
import { useLenis } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(useGSAP);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
  }, [open, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useGSAP(
    () => {
      if (!open) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-menu-item]", {
          y: 16,
          autoAlpha: 0,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.05,
        });
      });
    },
    { scope: panelRef, dependencies: [open] }
  );

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-300 ${
        solid
          ? "border-b border-neutral-200/60 bg-paper/90 text-ink backdrop-blur-md"
          : "border-b border-transparent bg-paper/0 text-ink"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[4.5rem] md:px-8"
      >
        <AnchorLink
          href="#top"
          className="flex items-baseline gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="font-display text-2xl leading-none">Wrick</span>
          <span
            className="hidden text-sm text-muted sm:inline"
          >
            Event and Garden
          </span>
        </AnchorLink>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <AnchorLink
                href={l.href}
                className="rounded-full px-3.5 py-2 text-[0.9375rem] transition-colors hover:bg-ink/5"
              >
                {l.label}
              </AnchorLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <AnchorLink href="#inquire" className={`${buttonPrimary} hidden sm:inline-flex`}>
            Book or inquire
          </AnchorLink>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full hover:bg-ink/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="h-[calc(100dvh-4rem)] overflow-y-auto bg-paper px-5 pb-10 pt-6 text-ink lg:hidden"
          data-lenis-prevent
        >
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href} data-menu-item className="border-b border-neutral-200/60">
                <AnchorLink
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-3xl"
                >
                  {l.label}
                </AnchorLink>
              </li>
            ))}
          </ul>
          <div data-menu-item className="mt-8 flex flex-col gap-3">
            <AnchorLink
              href="#inquire"
              onClick={() => setOpen(false)}
              className={`${buttonPrimary} w-full`}
            >
              Book or inquire
            </AnchorLink>
            <a
              href={`tel:${business.phones.primary.tel}`}
              className="text-center text-muted underline-offset-4 hover:underline"
            >
              Call {business.phones.primary.display}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
