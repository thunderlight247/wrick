"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Check, Minus, Plus, MessageCircle, Phone } from "lucide-react";
import { useReveal } from "@/lib/useReveal";
import { buildInquiryLink, buildInquiryMessage } from "@/lib/whatsapp";
import { buttonPrimary } from "@/components/ui/buttonStyles";
import {
  business,
  eventCategories,
  guestRange,
  rentalInventory,
  servicePillars,
} from "@/data/venueData";

type RentalState = Record<
  string,
  { selected: boolean; quantity: number; edited: boolean }
>;

const initialRentals = (guests: number): RentalState =>
  Object.fromEntries(
    rentalInventory.map((r) => [
      r.id,
      {
        selected: ["chairs", "tables", "tablecloths"].includes(r.id),
        quantity: r.suggest(guests),
        edited: false,
      },
    ])
  );

export default function ServicesAndEstimator() {
  return (
    <section id="services" aria-labelledby="services-heading" className="border-t border-neutral-200/60">
      <Pillars />
      <Estimator />
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Pillars() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
      <div className="max-w-2xl">
        <h2
          id="services-heading"
          data-reveal
          className="text-4xl leading-[1.05] tracking-[-0.02em] md:text-[3.5rem]"
        >
          The venue, the styling and the rentals
        </h2>
        <p data-reveal className="mt-5 text-[1.0625rem] leading-relaxed text-muted">
          Book one, or let one team handle all three. Rentals are also
          available for events at your own location.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 border-t border-neutral-200/60 md:grid-cols-3">
        {servicePillars.map(({ id, title, icon: Icon, body, points }, i) => (
          <article
            key={id}
            data-reveal
            className={`py-8 md:px-8 md:py-10 ${i > 0 ? "border-t border-neutral-200/60 md:border-l md:border-t-0" : "md:pl-0"} ${i === 2 ? "md:pr-0" : ""}`}
          >
            <Icon className="size-6 text-lawn" aria-hidden />
            <h3 className="mt-5 text-[1.75rem] leading-tight">{title}</h3>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{body}</p>
            <ul className="mt-6 space-y-2 text-[0.9375rem]">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <Check className="mt-1 size-4 shrink-0 text-lawn" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Estimator() {
  const ids = useId();
  const [eventTypeId, setEventTypeId] = useState(eventCategories[0].id);
  const [guests, setGuests] = useState<number>(guestRange.default);
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState<string>();
  const [includeVenue, setIncludeVenue] = useState(true);
  const [rentals, setRentals] = useState<RentalState>(() =>
    initialRentals(guestRange.default)
  );
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  // Today's date is only known on the client; set it after mount.
  useEffect(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    setMinDate(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
  }, []);

  const updateGuests = (value: number, clamp = true) => {
    const floor = clamp ? guestRange.min : 1;
    const g = Math.min(guestRange.max, Math.max(floor, Math.round(value) || floor));
    setGuests(g);
    // Re-suggest quantities the visitor hasn't edited by hand.
    setRentals((prev) => {
      const next: RentalState = { ...prev };
      rentalInventory.forEach((r) => {
        if (!prev[r.id].edited) next[r.id] = { ...prev[r.id], quantity: r.suggest(g) };
      });
      return next;
    });
  };

  const toggleRental = (id: string) =>
    setRentals((prev) => ({ ...prev, [id]: { ...prev[id], selected: !prev[id].selected } }));

  const setQuantity = (id: string, q: number) =>
    setRentals((prev) => ({
      ...prev,
      [id]: { ...prev[id], quantity: Math.max(1, Math.min(2000, q)), edited: true, selected: true },
    }));

  const selection = useMemo(
    () => ({ eventTypeId, guests, date, includeVenue, rentals, name, notes }),
    [eventTypeId, guests, date, includeVenue, rentals, name, notes]
  );
  const message = useMemo(() => buildInquiryMessage(selection), [selection]);
  const link = useMemo(() => buildInquiryLink(selection), [selection]);

  const fill = ((guests - guestRange.min) / (guestRange.max - guestRange.min)) * 100;
  const selectedCount = rentalInventory.filter((r) => rentals[r.id].selected).length;

  return (
    <div id="inquire" className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-24 pt-16 md:px-8 md:pb-32 md:pt-24">
      <div className="rounded-[2rem] border border-neutral-200/60 bg-white/70 p-5 sm:p-8 lg:p-12">
        <div className="max-w-2xl">
          <h2 className="text-3xl leading-tight tracking-[-0.015em] md:text-[2.75rem]">
            Put your event together
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">
            Choose what you need and we’ll suggest quantities for your guest
            count. Sending opens WhatsApp with your selections filled in, so
            you can check them before they reach us.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <form
            className="space-y-10 lg:col-span-7"
            onSubmit={(e) => {
              e.preventDefault();
              // Same-tab navigation hands off to the WhatsApp app on phones.
              window.location.href = link;
            }}
          >
            {/* Event type */}
            <fieldset>
              <legend className="text-lg font-medium">What are you planning?</legend>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {eventCategories.map(({ id, label, icon: Icon }) => {
                  const active = eventTypeId === id;
                  return (
                    <label
                      key={id}
                      className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lawn ${
                        active
                          ? "border-lawn bg-lawn-soft"
                          : "border-neutral-200/80 hover:border-neutral-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="eventType"
                        value={id}
                        checked={active}
                        onChange={() => setEventTypeId(id)}
                        className="sr-only"
                      />
                      <Icon className={`size-5 ${active ? "text-lawn" : "text-muted"}`} aria-hidden />
                      <span className="text-[0.9375rem]">{label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Guests + date */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor={`${ids}-guests`} className="text-lg font-medium">
                    Guests
                  </label>
                  <input
                    type="number"
                    inputMode="numeric"
                    aria-label="Guest count"
                    min={guestRange.min}
                    max={guestRange.max}
                    value={guests}
                    onChange={(e) => updateGuests(Number(e.target.value), false)}
                    onBlur={(e) => updateGuests(Number(e.target.value))}
                    className="w-24 rounded-lg border border-neutral-200/80 bg-paper px-2 py-1 text-right font-display text-2xl tabular-nums focus:border-lawn focus:outline-none"
                  />
                </div>
                <input
                  id={`${ids}-guests`}
                  type="range"
                  min={guestRange.min}
                  max={guestRange.max}
                  step={guestRange.step}
                  value={guests}
                  onChange={(e) => updateGuests(Number(e.target.value))}
                  className="range-lawn mt-2 w-full"
                  style={{ "--fill": `${Math.max(0, fill)}%` } as React.CSSProperties}
                />
                <div className="flex justify-between text-xs text-muted">
                  <span>{guestRange.min}</span>
                  <span>{guestRange.max}+</span>
                </div>
              </div>

              <div>
                <label htmlFor={`${ids}-date`} className="text-lg font-medium">
                  Tentative date
                </label>
                <input
                  id={`${ids}-date`}
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-3 block min-h-12 w-full rounded-xl border border-neutral-200/80 bg-paper px-4 text-base focus:border-lawn focus:outline-none"
                />
                <p className="mt-2 text-xs text-muted">Leave empty if you’re still deciding.</p>
              </div>
            </div>

            {/* Venue toggle */}
            <div className="flex items-start justify-between gap-6 rounded-2xl border border-neutral-200/80 p-4">
              <div>
                <p id={`${ids}-venue`} className="font-medium">
                  Host it at Wrick garden
                </p>
                <p className="mt-1 text-sm text-muted">
                  Turn off if you only need rentals delivered to your own location.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={includeVenue}
                aria-labelledby={`${ids}-venue`}
                onClick={() => setIncludeVenue((v) => !v)}
                className={`relative mt-1 inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                  includeVenue ? "bg-lawn" : "bg-neutral-300"
                }`}
              >
                <span
                  className={`inline-block size-5 rounded-full bg-paper shadow-sm transition-transform duration-200 ${
                    includeVenue ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Rentals */}
            <fieldset>
              <legend className="text-lg font-medium">Rentals and styling</legend>
              <p className="mt-1 text-sm text-muted">
                Quantities follow your guest count until you change them.
              </p>
              <ul className="mt-4 divide-y divide-neutral-200/60 rounded-2xl border border-neutral-200/80">
                {rentalInventory.map((r) => {
                  const state = rentals[r.id];
                  const Icon = r.icon;
                  const isPackage = r.id === "decor";
                  return (
                    <li key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4">
                      <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={state.selected}
                          onChange={() => toggleRental(r.id)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden
                          className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lawn ${
                            state.selected ? "border-lawn bg-lawn text-paper" : "border-neutral-300"
                          }`}
                        >
                          {state.selected && <Check className="size-4" />}
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-2 font-medium">
                            <Icon className="size-4 text-muted" aria-hidden />
                            {r.label}
                          </span>
                          <span className="mt-0.5 block text-sm text-muted">{r.description}</span>
                        </span>
                      </label>

                      {!isPackage && (
                        <div
                          className={`ml-9 flex items-center rounded-full border border-neutral-200/80 sm:ml-0 ${
                            state.selected ? "" : "opacity-50"
                          }`}
                        >
                          <button
                            type="button"
                            aria-label={`Fewer ${r.unit}`}
                            onClick={() => setQuantity(r.id, state.quantity - 1)}
                            className="inline-flex size-10 items-center justify-center rounded-full hover:bg-ink/5"
                          >
                            <Minus className="size-4" />
                          </button>
                          <input
                            type="number"
                            inputMode="numeric"
                            aria-label={`${r.label} quantity`}
                            value={state.quantity}
                            onChange={(e) => setQuantity(r.id, Number(e.target.value) || 1)}
                            className="w-14 bg-transparent text-center tabular-nums focus:outline-none"
                          />
                          <button
                            type="button"
                            aria-label={`More ${r.unit}`}
                            onClick={() => setQuantity(r.id, state.quantity + 1)}
                            className="inline-flex size-10 items-center justify-center rounded-full hover:bg-ink/5"
                          >
                            <Plus className="size-4" />
                          </button>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </fieldset>

            {/* Contact + notes */}
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label htmlFor={`${ids}-name`} className="text-lg font-medium">
                  Your name <span className="text-sm font-normal text-muted">(optional)</span>
                </label>
                <input
                  id={`${ids}-name`}
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-3 block min-h-12 w-full rounded-xl border border-neutral-200/80 bg-paper px-4 text-base focus:border-lawn focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor={`${ids}-notes`} className="text-lg font-medium">
                  Anything else? <span className="text-sm font-normal text-muted">(optional)</span>
                </label>
                <textarea
                  id={`${ids}-notes`}
                  rows={3}
                  value={notes}
                  placeholder="Colours, timing, catering, tent preference…"
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-3 block w-full rounded-xl border border-neutral-200/80 bg-paper px-4 py-3 text-base focus:border-lawn focus:outline-none"
                />
              </div>
            </div>

            {/* Mobile send bar */}
            <div className="sticky bottom-3 z-10 lg:hidden">
              <button type="submit" className={`${buttonPrimary} w-full shadow-lg shadow-ink/10`}>
                <MessageCircle className="size-5" aria-hidden />
                Send inquiry via WhatsApp
              </button>
            </div>
          </form>

          {/* Summary */}
          <aside className="lg:col-span-5" aria-labelledby={`${ids}-summary`}>
            <div className="rounded-3xl bg-lawn-soft p-6 lg:sticky lg:top-24 lg:p-8">
              <h3 id={`${ids}-summary`} className="text-2xl">
                Your inquiry
              </h3>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-muted">Event</dt>
                  <dd className="mt-0.5 font-medium">
                    {eventCategories.find((e) => e.id === eventTypeId)?.label}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Guests</dt>
                  <dd className="mt-0.5 font-medium tabular-nums">{guests}</dd>
                </div>
                <div>
                  <dt className="text-muted">Venue</dt>
                  <dd className="mt-0.5 font-medium">{includeVenue ? "Wrick garden" : "Rentals only"}</dd>
                </div>
                <div>
                  <dt className="text-muted">Items</dt>
                  <dd className="mt-0.5 font-medium">{selectedCount} selected</dd>
                </div>
              </dl>

              <p className="mt-6 text-sm text-muted">Message preview</p>
              <pre
                data-lenis-prevent
                className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl border border-neutral-200/60 bg-paper p-4 font-sans text-[0.8125rem] leading-relaxed text-ink"
              >
                {message}
              </pre>

              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonPrimary} mt-6 hidden w-full lg:inline-flex`}
              >
                <MessageCircle className="size-5" aria-hidden />
                Send inquiry via WhatsApp
              </a>
              <a
                href={`tel:${business.phones.primary.tel}`}
                className="mt-4 flex items-center justify-center gap-2 text-sm text-ink underline-offset-4 hover:underline"
              >
                <Phone className="size-4" aria-hidden />
                Or call {business.phones.primary.display}
              </a>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Quantities are suggestions. We confirm availability and pricing
                when we reply.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
