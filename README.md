# Wrick Event and Garden — website demo

Presentation build for **Wrick Event and Garden**, an outdoor wedding venue, event space and equipment rental provider in Winneba, Central Region, Ghana.

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Lenis · GSAP ScrollTrigger · lucide-react

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

Node 18.18+ (Node 20 or 22 recommended).

## Structure

```
src/
  app/
    layout.tsx              Fonts, SEO metadata, EventVenue JSON-LD, Lenis provider
    page.tsx                Section order
    globals.css             Tailwind v4 theme tokens (paper, ink, lawn accent)
    icon.svg                Favicon
    api/upload/route.ts     Guest photo upload: rate limit + validation + storage hook
  components/
    SmoothScrollProvider.tsx  Lenis (lerp 0.1) driven by the GSAP ticker
    Navbar.tsx
    Hero.tsx                  Page-load reveal (photo frame + split headline)
    VenueFeatures.tsx         Bento: garden, accessibility, hours, event types
    ServicesAndEstimator.tsx  Three service pillars + WhatsApp inquiry builder
    GalleryAndUpload.tsx      Filterable masonry, lightbox, guest photo upload
    Testimonials.tsx          Google rating + reviews
    LocationFooter.tsx        Map embed, directions, phones, footer
    ui/                       AnchorLink, SplitWords, button styles
  data/venueData.ts         All business details, inventory, gallery, reviews
  lib/
    whatsapp.ts             Builds the pre-filled wa.me message
    uploadValidation.ts     Shared client/server file rules
    rateLimit.ts            In-memory fixed-window limiter
    supabase.ts             Supabase Storage connection point
    useReveal.ts            Scoped, auto-reverting GSAP stagger reveal
public/images/              Venue photos supplied by the client
```

## Content to replace before launch

- **Reviews** in `src/data/venueData.ts` are marked `isSample: true` and the page labels them as samples. Swap in real Google reviews (with permission) and set `isSample: false`.
- **Gallery** items with `onSite: false` are Unsplash placeholders. Add more real event photos to `public/images/` and list them in `galleryItems`.
- **Site URL**: set `NEXT_PUBLIC_SITE_URL` once the domain is known.

## Connect Supabase Storage (guest photos)

1. `npm install @supabase/supabase-js`
2. Create a bucket called `guest-photos`.
3. Copy `.env.example` to `.env.local` and fill in the Supabase URL and service role key.
4. In `src/lib/supabase.ts`, uncomment the upload block.

Until then, `/api/upload` validates each photo (type, size, magic bytes), applies the rate limit and replies in demo mode without storing anything.

For serverless hosting, replace the in-memory limiter in `src/lib/rateLimit.ts` with a shared store such as Upstash Redis; the function signature can stay the same.
