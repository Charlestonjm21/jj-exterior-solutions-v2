# J&J Exterior Solutions — v2 redesign

A refreshed Next.js 14 site keeping the original structure but with a tighter
design system, real service detail, and motion that earns its place.

## What's different from v1

- **Editorial direction** instead of generic-contractor blue. Warm bone, deep navy, rust accent. Fraunces (display serif) + Inter (body).
- **The hero actually sells.** Big serif headline with staggered word reveal, split layout with a caption-style image plate, phone number visible in nav at all times.
- **Services as an editorial list** (numbered, hoverable, starting-price column) instead of three identical "Our Experience" cards.
- **Process section + stats** so visitors learn how a job actually runs.
- **Testimonials** — the v1 site doesn't have any, which kills trust on service businesses.
- **Bento gallery** with hover captions instead of a flat 3×2 grid of empty thumbs.
- **Sticky nav with smart background** that fades in on scroll.

## Install

```bash
# from the repo root
cp -r jj-site/. .
npm install
npm run dev
```

## Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- lucide-react (icons)
- Google Fonts via `next/font` — Fraunces + Inter

## Placeholders to replace

**Images** in `public/images/`:
- `hero.jpg` — best before/after or in-progress shot, vertical-ish (4:5)
- `work-1.jpg` through `work-5.jpg` — six job photos for the bento gallery

**Form handler** in `components/Contact.tsx` — wire `handleSubmit` to Resend,
Formspree, or a Next.js API route. Right now it just flips a "thanks" state.

**Newsletter handler** in `components/Footer.tsx` — same deal.

## Design tokens

All colors live as CSS variables in `app/globals.css` and are exposed to
Tailwind via `tailwind.config.ts`:

- `bone` `#f4efe6` — page background
- `bone-soft` `#ebe4d6` — section variation
- `ink` `#0e1a2b` — primary text, dark sections
- `rust` `#c2410c` — single accent (CTAs, hover, punctuation)
- `moss` `#3f5a3a` — reserved for future use

Type scale: `display-1` (hero), `display-2` (section heads), `display-3` (cards).

## Structure

```
app/
  layout.tsx         # fonts, metadata, body shell
  page.tsx           # composes all sections
  globals.css        # tokens, grain, marquee, link-draw
components/
  Nav.tsx            # sticky w/ scroll-triggered backdrop
  Hero.tsx           # split layout, word-by-word reveal
  Marquee.tsx        # infinite service-name marquee
  Services.tsx       # numbered editorial list
  About.tsx          # stats + 3-step process
  Work.tsx           # bento gallery
  Testimonials.tsx   # 3-up reviews
  Contact.tsx        # form + info column
  Footer.tsx         # wordmark, newsletter, legal
```
