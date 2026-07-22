# Funky B&T — Website

Premium, conversion-focused, fully responsive website for **Funky B&T**, a small
chops, grills, Nigerian meals and catering restaurant based in Gbagada, Lagos.

Built with **React (Vite) + TypeScript + Tailwind CSS + Framer Motion + React
Router**.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check (`tsc -b`) and build for production into `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## Project structure

```
src/
  components/
    layout/     Nav, mobile menu, footer, WhatsApp button, sticky mobile order bar
    sections/   Hero, FeaturedSpecial, ExperienceStrip, SignatureMenu, WhyLoveUs,
                Catering, Gallery, Reviews, RecentlyOrdered, FAQ, CTA, ContactCatering
    ui/         Reveal (scroll animation), MenuCard, CartDrawer, Lightbox, SectionHeading
  context/      CartContext (order cart state)
  data/         Menu items, catering packages, reviews, FAQs, gallery images
  hooks/        useScrolled (nav shrink-on-scroll)
  lib/          Currency formatting, WhatsApp link/message helpers
  pages/        Home, NotFound
  types.ts      Shared TypeScript types
public/
  robots.txt, sitemap.xml, favicon.svg
```

## Design tokens (Tailwind)

| Token      | Value     | Usage                          |
|------------|-----------|---------------------------------|
| `bg`       | `#F5EFE6` | Page background (cream)         |
| `cta`      | `#D94E1F` | Primary buttons, price accents  |
| `heading`  | `#1A1A1A` | Headings, dark nav/menu bg      |
| `accent`   | `#F2A93B` | Hover states, dividers, badges  |
| `body`     | `#3D3D3D` | Body text                       |
| `ink`      | `#0F0D0B` | Catering section background     |

Fonts: **Cormorant Garamond** (`font-display`) for headings, **Manrope**
(`font-body`) for body text — loaded via Google Fonts in `index.html`.

## Notes for going live

- Swap the Unsplash placeholder photography in `src/data/*.ts` and the section
  components for real photos of Funky B&T dishes.
- Update `RESTAURANT_PHONE_INTL` / `RESTAURANT_PHONE_DISPLAY` in
  `src/lib/whatsapp.ts` if the WhatsApp ordering number ever changes.
- Confirm catering starting prices in `src/data/catering.ts` — these are
  placeholder figures.
- Update `https://funkybandt.com` references in `index.html`,
  `public/robots.txt` and `public/sitemap.xml` once a real domain is live.
- The catering inquiry form and newsletter form currently just show a
  confirmation message in the UI — wire them up to your email/CRM or a
  service like Formspree before launch.
- Deploy `dist/` (after `npm run build`) to any static host: Vercel, Netlify,
  Cloudflare Pages, etc.
# fbt
