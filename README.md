# Gharieb | GHARIEB TECHNOLOGIES — Smart Link Hub

[![CI](https://github.com/GhariebML/Aurvix_Links/actions/workflows/ci.yml/badge.svg)](https://github.com/GhariebML/Aurvix_Links/actions/workflows/ci.yml)

The official bilingual (Arabic / English) digital identity and smart link hub for **GHARIEB TECHNOLOGIES** (`غريب للتقنيات`), serving the QR code printed on company business cards, pitch decks, and promotional materials.

Built as a static, zero-JavaScript [Astro](https://astro.build) site with strict Vercel Content-Security-Policy headers and self-hosted **Cairo** (Arabic) and **Inter** (English) typography.

## Edit content & links

All corporate copy, bilingual labels, capabilities, and destinations live in **`src/config/links.ts`**.

## Local development

Requires Node 24.

```bash
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local dev server |
| `npm run check` | Type-checks the Astro & TypeScript codebase |
| `npm run build` | Builds the production static site into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run brand` | Regenerates favicons and the Open Graph preview image |

## Official Corporate Logo

Place the official `GHARIEB TECHNOLOGIES Logo.svg` (or `.png`) in the project root and run `npm run brand` to regenerate favicons and `public/og-image.png` using the exact corporate mark.

## QR Code & Deployment Continuity

- **Production QR Destination:** `https://aurvix-links.vercel.app/` (root route `/`)
- Build settings and security headers are configured in `vercel.json`.
- Every push to `main` deploys to production on Vercel while preserving existing printed QR codes.
