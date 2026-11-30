# tadejferk.dev

Source of my portfolio site: **[tadejferk.dev](https://tadejferk.dev)** (Slovenian) and **[tadejferk.dev/en](https://tadejferk.dev/en)** (English).

## Stack

- **Next.js 16** (App Router, static generation) with **React 19** and **TypeScript**
- **Tailwind CSS 4** with design tokens in `src/app/globals.css`
- **Framer Motion** for scroll reveals, the hover-scrollable project previews and the Futwizard solve-loader simulator
- **Resend** for the contact form (`src/app/api/contact/route.ts`)
- Hosted on **Vercel**

## Highlights

- Two locales on real URLs (`/` and `/en`) sharing one root layout, with `hreflang`, per-locale Open Graph data and a sitemap
- Instant language switch as a client-side navigation that keeps the scroll position and never replays entrance animations
- "How it was built" pages for Futwizard and Parcel Radar (`/projekti/*`, `/en/projects/*`), generated statically from typed content in `src/lib/case-studies/`
- Bento hero: intro, portrait, contact, experience, live products and a Futwizard highlight as one grid that fits the first screen
- Custom 404 page with links back to the projects
- Per-locale Open Graph images plus a square portrait for search result thumbnails
- Project screenshots served as AVIF/WebP through `next/image`
- Accessibility: skip link, visible focus styles, reduced-motion support in CSS and Framer Motion, labelled controls

## Running locally

```bash
npm install
npm run dev
```

The contact form needs `RESEND_API_KEY` and `CONTACT_TO_EMAIL`; without them the route answers with 503.

## Structure

```
src/
  app/            routes (/, /en, /projekti/[slug], /en/projects/[slug]), root layout, API route, sitemap, robots
  components/     page sections (hero, work, about, services, contact) and case study pages
  lib/            dictionaries (SL/EN copy), case study content, site config, locale context
public/showcase/  project screenshots
```
