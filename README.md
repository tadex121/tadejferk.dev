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
- Language switch as a client-side navigation with a View Transitions cross-fade that keeps the scroll position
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
  app/            routes (/, /en), root layout, API route, sitemap, robots
  components/     page sections (hero, work, about, services, contact)
  lib/            dictionaries (SL/EN copy), site config, locale context
public/showcase/  project screenshots
```
