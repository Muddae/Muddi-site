# Muddi — Meta Ads for Home Services

Single-page cold-outreach site. Next.js 14 (App Router) + Tailwind CSS + TypeScript. No other dependencies.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before deploying — 3 things to replace

1. **Calendly link** — in `app/page.tsx`, set `CALENDLY_URL` at the top of the file.
2. **Video** — in `app/page.tsx`, set `VIDEO_EMBED_URL` to your Loom or YouTube *embed* URL (e.g. `https://www.youtube.com/embed/VIDEO_ID` or `https://www.loom.com/embed/VIDEO_ID`). Leave it as `""` to keep the placeholder.
3. **Headshot** — drop your photo into `public/` (e.g. `headshot.jpg`) and change the two `src="/headshot.svg"` references in `app/page.tsx`. The photo appears twice: small circle in the hero, large in the About section.

Optional: add `public/og-image.png` (1200×630) for social sharing previews — it's already referenced in `app/layout.tsx`.

## Deploy to Vercel

```bash
npm i -g vercel
vercel deploy --prod
```

Or push to a Git repo and import it at vercel.com — zero config needed.
