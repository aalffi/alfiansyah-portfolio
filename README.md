# Alfiansyah — Portfolio

A modern, premium personal portfolio site built with Next.js 16, TypeScript, and Tailwind CSS v4. Single-page layout with seven sections, designed to be fast, accessible, and recruiter-friendly.

## Tech Stack

- **Framework**: Next.js 16.2.9 (App Router, Turbopack)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 (CSS-first config, `@theme inline`)
- **Runtime**: React 19.2.4
- **Icons**: lucide-react
- **OG Image**: `next/og` `ImageResponse` (no external image service)

## Features

- **Single source of truth for content** — all copy, links, and metadata live in `lib/data.ts`
- **7 sections**: About, Academic, Experience, Tech Stack, Projects, Certification, Contact
- **Sticky navbar** with scroll-spy and animated mobile menu
- **Scroll-reveal animations** that respect `prefers-reduced-motion`
- **Scroll-to-top button** with hide-on-top logic
- **SEO**: JSON-LD `Person` schema, dynamic 1200×630 Open Graph image, complete `<head>` metadata
- **Accessibility**: skip-to-content link, semantic HTML, ARIA labels, global `:focus-visible` outline
- **Performance**: 100% static prerender, `next/image` responsive sizes, font subsetting via `next/font`

## Quick Start

```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with Turbopack |
| `npm run build` | Production build (includes TypeScript check) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
app/
├── globals.css          # Tailwind v4 @theme tokens + base styles
├── layout.tsx           # Root layout, metadata, JSON-LD, skip-link
├── opengraph-image.tsx  # Dynamic 1200×630 OG image
└── page.tsx             # Composes all sections

components/
├── Navbar.tsx           # Sticky nav with scroll-spy + mobile menu
├── Footer.tsx
├── ScrollToTop.tsx      # Floating back-to-top button
├── Reveal.tsx           # Scroll-reveal wrapper
├── ui/                  # Reusable primitives: Badge, Card, Section, Timeline
└── sections/            # About, Academic, Experience, TechStack, Projects, Certification, Contact

lib/
├── data.ts              # All content (profile, experience, projects, etc.) — edit here
├── hooks.ts             # useReveal, useScrollSpy
└── utils.ts             # cn() className joiner

public/
├── profile.png          # Profile photo (replace to update)
├── E-learning.JPG       # Project thumbnails
├── Kostify.jpg
├── VibeFinance.JPG
├── FocusVibe.JPG
└── favicon.ico
```

## Customization

All user-facing content is centralized in [`lib/data.ts`](./lib/data.ts):

- `profile` — name, tagline, status, contact photo config
- `academic`, `experiences`, `techStack`, `projects`, `certifications` — section data
- `contact` — email, LinkedIn, WhatsApp

To swap the profile photo, replace `public/profile.png` and update the `width`/`height` fields under `profile.photo` to match the new file's actual pixel dimensions (used by `next/image` for layout reservation).

To add a new project, append an entry to the `projects` array — the card, badge, and link footers render automatically based on which fields you fill (`live`, `repo`, `category` are all optional).

## Design Tokens

Colors, radii, and font families are defined as CSS custom properties in `app/globals.css` under `@theme inline`. Currently 11 tokens drive the entire palette:

`--color-base` `--color-surface` `--color-subtle` `--color-primary` `--color-body` `--color-muted` `--color-accent` `--color-accent-hover` `--color-accent-soft` `--color-border` `--color-mono-accent`

## Build & Deploy

```bash
npm run build
```

The build outputs a fully static site (3 routes, 5 pages). It can be deployed to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, or a plain Node server).

### Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Absolute URL used for `metadataBase` and JSON-LD `url` (e.g. `https://alfiansyah.dev`). Falls back to `http://localhost:3000` in dev. |

Set this in your deploy platform's environment settings.

## License

Personal portfolio code. Feel free to use as reference; please don't copy the content (name, photo, projects, certifications) verbatim.
