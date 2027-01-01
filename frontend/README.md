# Codonium — Frontend

Static-export Next.js (App Router, TypeScript, Tailwind) site for Codonium.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # outputs static site to ./out
```

Copy `.env.example` to `.env.local` and point `NEXT_PUBLIC_API_URL` at the
backend (see `../backend`) for the contact/booking form and newsletter widget
to work.

All pages, titles, meta descriptions, JSON-LD and `sitemap.xml`/`robots.txt`
mirror the original site 1:1 (see `lib/site.ts`). The intro loader
(`components/Loader.tsx`) runs once per session, respects
`prefers-reduced-motion`, and finishes in under 3s.
