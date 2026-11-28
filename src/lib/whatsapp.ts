import { business, eventCategories, rentalInventory, whatsappLink } from "@/data/venueData";

export type InquirySelection = {
  eventTypeId: string;
  guests: number;
  date: string; // yyyy-mm-dd or empty
  includeVenue: boolean;
  rentals: Record<string, { selected: boolean; quantity: number }>;
  name?: string;
  notes?: string;
};

const formatDate = (iso: string) => {
  if (!iso) return "Not decided yet";
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

/** Builds the plain-text WhatsApp message from the estimator state. */
export function buildInquiryMessage(s: InquirySelection): string {
  const event = eventCategories.find((e) => e.id === s.eventTypeId);
  const chosen = rentalInventory.filter((r) => s.rentals[r.id]?.selected);

  const lines: string[] = [
    `Hello ${business.name}, I'd like to make an inquiry.`,
    "",
    `Event: ${event?.label ?? "Not sure yet"}`,
    `Tentative date: ${formatDate(s.date)}`,
    `Estimated guests: ${s.guests}`,
    `Venue: ${s.includeVenue ? "Host it at Wrick garden" : "My own location (rentals only)"}`,
  ];

  if (chosen.length) {
    lines.push("", "Rentals & services:");
    chosen.forEach((r) => {
      const qty = s.rentals[r.id]?.quantity ?? 0;
      lines.push(
        r.id === "decor" ? `- ${r.label}` : `- ${r.label}: ${qty} ${r.unit}`
      );
    });
  } else {
    lines.push("", "Rentals: none selected yet");
  }

  if (s.notes?.trim()) lines.push("", `Notes: ${s.notes.trim()}`);
  if (s.name?.trim()) lines.push("", `Name: ${s.name.trim()}`);

  lines.push("", "Please let me know availability and pricing. Thank you.");
  return lines.join("\n");
}

export function buildInquiryLink(s: InquirySelection): string {
  return whatsappLink(buildInquiryMessage(s));
}
