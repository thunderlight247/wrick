import type { LucideIcon } from "lucide-react";
import {
  Accessibility,
  Armchair,
  Briefcase,
  CakeSlice,
  CarFront,
  Flower2,
  HandHeart,
  Heart,
  Layers,
  Sparkles,
  Table2,
  Toilet,
  Trees,
  UtensilsCrossed,
  CircleDot,
  Shirt,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Business profile (verified Google Business Profile data)            */
/* ------------------------------------------------------------------ */

export const business = {
  name: "Wrick Event and Garden",
  alternateName: "Wrick Events and Garden",
  tagline: "Outdoor garden venue, event styling and rentals in Winneba",
  plusCode: "993J+FR7, Winneba",
  street: "993J+FR7, adjacent to Don Bosco Primary School",
  landmark: "Adjacent to Don Bosco Primary School",
  city: "Winneba",
  region: "Central Region",
  country: "Ghana",
  countryCode: "GH",
  coordinates: {
    lat: 5.3538,
    lng: -0.619,
    dms: `5°21'13.7"N 0°37'08.4"W`,
  },
  /** Google Business Profile share link */
  googleProfileUrl: "https://share.google/KylKX9FAVF0ydHpPt",
  /** Turn-by-turn directions from the visitor's current location */
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=5.3538%2C-0.6190",
  /** Keyless Google Maps embed centred on the venue */
  mapEmbedUrl:
    "https://maps.google.com/maps?q=5.3538,-0.6190&z=17&hl=en&output=embed",
  phones: {
    primary: { display: "+233 24 090 1344", tel: "+233240901344" },
    secondary: [
      { display: "+233 24 258 2656", tel: "+233242582656" },
      { display: "+233 24 258 2665", tel: "+233242582665" },
      { display: "+233 59 178 2998", tel: "+233591782998" },
    ],
  },
  /** WhatsApp number in wa.me format (country code, no plus or spaces) */
  whatsapp: "233240901344",
  hours: {
    label: "Open 24 hours, Monday to Sunday",
    short: "Open 24 hours",
  },
  rating: {
    value: 4.0,
    best: 5,
    summary:
      "Guests on Google describe a cozy, serene garden and clean facilities.",
  },
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${business.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { label: "Venue", href: "#venue" },
  { label: "Services & rentals", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Guest moments", href: "#guest-moments" },
  { label: "Location", href: "#location" },
] as const;

/* ------------------------------------------------------------------ */
/* Event categories                                                    */
/* ------------------------------------------------------------------ */

export type EventCategory = {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

export const eventCategories: EventCategory[] = [
  {
    id: "wedding",
    label: "Wedding & reception",
    description:
      "Garden ceremonies under canopy tents, with the reception laid out on the same lawn.",
    icon: Heart,
  },
  {
    id: "corporate",
    label: "Corporate event",
    description:
      "Launches, end-of-year dinners and staff durbars with banquet seating.",
    icon: Briefcase,
  },
  {
    id: "private",
    label: "Private party",
    description:
      "Birthdays, naming ceremonies, anniversaries and family get-togethers.",
    icon: CakeSlice,
  },
  {
    id: "funeral",
    label: "Funeral refreshment",
    description:
      "A calm, shaded space to receive and serve guests after the service.",
    icon: HandHeart,
  },
];

/* ------------------------------------------------------------------ */
/* Service pillars                                                     */
/* ------------------------------------------------------------------ */

export const servicePillars = [
  {
    id: "hosting",
    title: "Venue hosting",
    icon: Trees,
    body: "An enclosed, level lawn for outdoor weddings, receptions, corporate events, birthdays, private celebrations and funeral refreshments. We set it up, you bring the guests.",
    points: ["Enclosed garden lawn", "Canopy and stretch tent setups", "Open 24 hours for setup and teardown"],
  },
  {
    id: "decor",
    title: "Event decoration & styling",
    icon: Flower2,
    body: "Full ceremony and reception styling in your colours: aisle runners, floral stands, centrepieces, chair sashes and table settings, planned with you and set before guests arrive.",
    points: ["Ceremony aisle and arch", "Centrepieces and florals", "Colour-matched sashes and napkins"],
  },
  {
    id: "rentals",
    title: "Equipment rentals",
    icon: Armchair,
    body: "Hire what you need for an event at Wrick or at your own location: chairs, banquet tables, tablecloths, chair covers, underplates and chafing dishes.",
    points: ["For on-site or off-site events", "Clean, matched sets", "Delivery can be arranged"],
  },
] as const;

/* ------------------------------------------------------------------ */
/* Rental inventory (used by the estimator)                            */
/* ------------------------------------------------------------------ */

export type RentalItem = {
  id: string;
  label: string;
  unit: string;
  description: string;
  icon: LucideIcon;
  /** Suggested quantity for a given guest count */
  suggest: (guests: number) => number;
};

export const rentalInventory: RentalItem[] = [
  {
    id: "chairs",
    label: "Event chairs",
    unit: "chairs",
    description: "White folding chairs, one per guest.",
    icon: Armchair,
    suggest: (g) => g,
  },
  {
    id: "tables",
    label: "Banquet tables",
    unit: "tables",
    description: "Seats about 10 guests per table.",
    icon: Table2,
    suggest: (g) => Math.ceil(g / 10),
  },
  {
    id: "tablecloths",
    label: "Tablecloths",
    unit: "tablecloths",
    description: "Floor-length white linens, one per table.",
    icon: Layers,
    suggest: (g) => Math.ceil(g / 10),
  },
  {
    id: "chairCovers",
    label: "Chair covers & sashes",
    unit: "covers",
    description: "Fitted covers with a sash in your colour.",
    icon: Shirt,
    suggest: (g) => g,
  },
  {
    id: "underplates",
    label: "Underplates",
    unit: "underplates",
    description: "Gold charger plates for each setting.",
    icon: CircleDot,
    suggest: (g) => g,
  },
  {
    id: "chafingDishes",
    label: "Chafing dishes",
    unit: "dishes",
    description: "Keeps buffet food warm; about one per 25 guests.",
    icon: UtensilsCrossed,
    suggest: (g) => Math.max(2, Math.ceil(g / 25)),
  },
  {
    id: "decor",
    label: "Full decor package",
    unit: "package",
    description: "Ceremony and reception styling in your colours.",
    icon: Sparkles,
    suggest: () => 1,
  },
];

export const guestRange = { min: 20, max: 600, step: 10, default: 150 } as const;

/* ------------------------------------------------------------------ */
/* Accessibility & facilities                                          */
/* ------------------------------------------------------------------ */

export const accessibilityFeatures = [
  {
    id: "entrance",
    label: "Wheelchair-accessible entrance",
    icon: Accessibility,
  },
  {
    id: "parking",
    label: "Wheelchair-accessible parking lot",
    icon: CarFront,
  },
  {
    id: "restroom",
    label: "Wheelchair-accessible restroom",
    icon: Toilet,
  },
  {
    id: "clean",
    label: "Clean on-site guest restrooms",
    icon: Sparkles,
  },
] as const;

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/*                                                                     */
/* These are SAMPLE entries for the presentation demo. They are shown  */
/* with a visible "sample" note. Replace them with real reviews copied */
/* (with permission) from the Google Business Profile before launch.   */
/* ------------------------------------------------------------------ */

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  context: string;
  rating: number;
  isSample: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "The garden is calm and the tents kept everyone cool through the afternoon. Restrooms were clean the whole day.",
    author: "Sample review",
    context: "Wedding reception",
    rating: 5,
    isSample: true,
  },
  {
    id: "t2",
    quote:
      "Cozy, serene place. Chairs and tables were set before we arrived and matched our colours.",
    author: "Sample review",
    context: "Birthday party",
    rating: 4,
    isSample: true,
  },
  {
    id: "t3",
    quote:
      "Easy to find near Don Bosco school. Parking worked for our older relatives, including a wheelchair user.",
    author: "Sample review",
    context: "Funeral refreshment",
    rating: 4,
    isSample: true,
  },
  {
    id: "t4",
    quote:
      "Good space for a staff dinner. A few more lights at the gate would help at night.",
    author: "Sample review",
    context: "Corporate dinner",
    rating: 3,
    isSample: true,
  },
];

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export type GalleryCategory = "Ceremonies" | "Receptions" | "Decor" | "Rentals";

export const galleryCategories: ("All" | GalleryCategory)[] = [
  "All",
  "Ceremonies",
  "Receptions",
  "Decor",
  "Rentals",
];

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
  /** true = photographed at Wrick Event and Garden */
  onSite: boolean;
};

const unsplash = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/ceremony-aisle.jpg",
    alt: "Red carpet aisle between rows of white-covered chairs under a stretch tent, with yellow balloon and floral stands",
    category: "Ceremonies",
    width: 720,
    height: 538,
    onSite: true,
  },
  {
    id: "g2",
    src: "/images/tablescape-blue.jpg",
    alt: "Long banquet table with white linen, gold underplates, sky-blue napkins and white and blue rose centrepieces",
    category: "Decor",
    width: 720,
    height: 958,
    onSite: true,
  },
  {
    id: "g3",
    src: "/images/reception-red.jpg",
    alt: "Reception under white and red canopy tents with round tables, gold charger plates and red chair sashes on the lawn",
    category: "Receptions",
    width: 720,
    height: 538,
    onSite: true,
  },
  {
    id: "g4",
    src: "/images/garden-lawn.jpg",
    alt: "The open garden lawn at Wrick with bamboo fencing, the restroom block and palm trees beyond the boundary wall",
    category: "Ceremonies",
    width: 720,
    height: 958,
    onSite: true,
  },
  {
    id: "g5",
    src: unsplash("photo-1464366400600-7168b8af9bc3"),
    alt: "Reception table set with glassware and floral centrepiece (placeholder image)",
    category: "Receptions",
    width: 900,
    height: 600,
    onSite: false,
  },
  {
    id: "g6",
    src: unsplash("photo-1519225421980-715cb0215aed"),
    alt: "Outdoor wedding ceremony seating facing a floral arch (placeholder image)",
    category: "Ceremonies",
    width: 900,
    height: 600,
    onSite: false,
  },
  {
    id: "g7",
    src: unsplash("photo-1478146896981-b80fe463b330"),
    alt: "Long dinner table styled with candles and flowers (placeholder image)",
    category: "Decor",
    width: 900,
    height: 1200,
    onSite: false,
  },
  {
    id: "g8",
    src: unsplash("photo-1505236858219-8359eb29e329"),
    alt: "Rows of event chairs arranged for a gathering (placeholder image)",
    category: "Rentals",
    width: 900,
    height: 600,
    onSite: false,
  },
  {
    id: "g9",
    src: unsplash("photo-1555244162-803834f70033"),
    alt: "Buffet line with chafing dishes keeping food warm (placeholder image)",
    category: "Rentals",
    width: 900,
    height: 600,
    onSite: false,
  },
  {
    id: "g10",
    src: unsplash("photo-1469371670807-013ccf25f16a"),
    alt: "Table setting with plates, cutlery and folded napkins (placeholder image)",
    category: "Rentals",
    width: 900,
    height: 1200,
    onSite: false,
  },
];

/* ------------------------------------------------------------------ */
/* Hero imagery                                                        */
/* ------------------------------------------------------------------ */

export const heroImage = {
  src: "/images/ceremony-aisle.jpg",
  alt: "A red carpet aisle set for a garden wedding ceremony at Wrick Event and Garden",
};
