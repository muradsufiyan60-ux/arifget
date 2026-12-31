# Arifget — Promotional Landing Page

Marketing landing page for **Arifget** (*"Find Work. Hire Talent. Grow Together."*), built with Next.js (App Router), TypeScript, Tailwind CSS v4, Lucide React, and Framer Motion.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification & Production Build

```bash
npm run typecheck
npm run build
npm start
```

## Project Structure

- `src/app/layout.tsx` — Root layout with Inter & Plus Jakarta Sans fonts, SEO metadata, Open Graph, and viewport config
- `src/app/globals.css` — Tailwind v4 design tokens, brand palette, architectural backdrop patterns, and reduced-motion safeguards
- `src/app/icon.svg` & `src/app/opengraph-image.tsx` — Brand favicon and Open Graph social preview card
- `src/app/page.tsx` — Full Arifget promotional landing page
- `src/app/login` & `src/app/signup` — Dual-portal account chooser routing users directly to the official Arifget auth pages (`https://arifget.com/auth/login`, `https://arifget.com/auth/register`, `https://seller.arifget.com/auth/signin`, `https://seller.arifget.com/auth/signup?type=client`)
- `src/app/contact`, `src/app/privacy`, `src/app/terms` — Clean redirects to the live pages on `https://arifget.com`
- `src/components/brand/arifget-logo.tsx` — Geometric ARIFGET wordmark and monogram
- `src/components/sections/` — Navbar, Hero, Value Strip, Benefits, For Clients & For Freelancers, How It Works, Final CTA, and Footer
- `src/lib/site.ts` — Shared navigation links, copy, features, journey steps, and footer configuration
- `public/images/` — Editorial visuals for the Hero workspace, For Clients, and For Freelancers sections

## Deploy on Vercel

1. Push this repository to GitHub (or deploy directly with the Vercel CLI).
2. Import the repository in [Vercel](https://vercel.com/new) — Next.js is auto-detected with zero extra configuration.
3. Or deploy via CLI after signing in:

```bash
npx vercel
npx vercel --prod
```

## Live Platform Integration

This landing page connects directly to the verified live Arifget portals:

- **Freelancers & Learners (`arifget.com`)**: Log In (`https://arifget.com/auth/login`), Sign Up (`https://arifget.com/auth/register`), Jobs (`https://arifget.com/jobs`), About, Contact, Privacy, and Terms
- **Clients & Sellers (`seller.arifget.com`)**: Log In (`https://seller.arifget.com/auth/signin`), Sign Up (`https://seller.arifget.com/auth/signup?type=client`), Portal (`https://seller.arifget.com/`)

Authentication happens directly on Arifget's official domains over HTTPS.
