"use client";

import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { useReveal } from "@/lib/useReveal";
import AnchorLink from "@/components/ui/AnchorLink";
import { buttonOutline, buttonPrimary } from "@/components/ui/buttonStyles";
import { business, navLinks, whatsappLink } from "@/data/venueData";

export default function LocationFooter() {
  const ref = useReveal<HTMLElement>();
  const allPhones = [business.phones.primary, ...business.phones.secondary];

  return (
    <>
      <section
        id="location"
        ref={ref}
        aria-labelledby="location-heading"
        className="border-t border-neutral-200/60"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              id="location-heading"
              data-reveal
              className="text-4xl leading-[1.05] tracking-[-0.02em] md:text-[3.5rem]"
            >
              Find us in Winneba
            </h2>

            <dl className="mt-10 space-y-7">
              <div data-reveal className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-lawn" aria-hidden />
                <div>
                  <dt className="font-medium">Address</dt>
                  <dd className="mt-1 leading-relaxed text-muted">
                    {business.plusCode}, {business.region}, {business.country}
                    <br />
                    {business.landmark}
                    <br />
                    <span className="text-sm tabular-nums">{business.coordinates.dms}</span>
                  </dd>
                </div>
              </div>

              <div data-reveal className="flex gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-lawn" aria-hidden />
                <div>
                  <dt className="font-medium">Hours</dt>
                  <dd className="mt-1 text-muted">{business.hours.label}</dd>
                </div>
              </div>

              <div data-reveal className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-lawn" aria-hidden />
                <div>
                  <dt className="font-medium">Phone</dt>
                  <dd className="mt-1">
                    <ul className="space-y-1">
                      {allPhones.map((p, i) => (
                        <li key={p.tel}>
                          <a
                            href={`tel:${p.tel}`}
                            className="inline-flex min-h-8 items-center tabular-nums text-ink underline-offset-4 hover:underline"
                          >
                            {p.display}
                          </a>
                          {i === 0 && <span className="ml-2 text-sm text-muted">also WhatsApp</span>}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </div>
            </dl>

            <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={business.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonPrimary}
              >
                <MapPin className="size-5" aria-hidden />
                Open in Google Maps
              </a>
              <a
                href={business.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonOutline}
              >
                <Navigation className="size-4" aria-hidden />
                Get directions
              </a>
            </div>
          </div>

          <div data-reveal className="lg:col-span-7">
            <div className="relative h-[22rem] overflow-hidden rounded-3xl border border-neutral-200/60 bg-neutral-200/50 sm:h-[28rem] lg:h-full lg:min-h-[34rem]">
              <iframe
                title={`Map showing ${business.name} in Winneba`}
                src={business.mapEmbedUrl}
                className="absolute inset-0 size-full border-0 grayscale-[35%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-lawn-deep text-paper">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 md:px-8 md:pt-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="font-display text-5xl leading-none md:text-6xl">Wrick</p>
              <p className="mt-3 text-paper/70">Event and Garden, Winneba</p>
              <a
                href={whatsappLink(`Hello ${business.name}, I'd like to ask about an event.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-5 text-[0.9375rem] font-medium text-lawn-deep transition-colors hover:bg-white"
              >
                <MessageCircle className="size-5" aria-hidden />
                Message us on WhatsApp
              </a>
            </div>

            <nav aria-label="Footer" className="md:col-span-3">
              <ul className="space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <AnchorLink href={l.href} className="text-paper/80 hover:text-paper">
                      {l.label}
                    </AnchorLink>
                  </li>
                ))}
                <li>
                  <AnchorLink href="#reviews" className="text-paper/80 hover:text-paper">
                    Reviews
                  </AnchorLink>
                </li>
              </ul>
            </nav>

            <div className="space-y-2.5 text-paper/80 md:col-span-3">
              <p>{business.plusCode}</p>
              <p>{business.landmark}</p>
              <p>{business.hours.label}</p>
              <a href={`tel:${business.phones.primary.tel}`} className="block tabular-nums hover:text-paper">
                {business.phones.primary.display}
              </a>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-2 border-t border-paper/15 pt-6 text-sm text-paper/60 sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} {business.name}</p>
            <p>Winneba, {business.region}, {business.country}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
