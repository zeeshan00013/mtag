# MTag Bike Islamabad

Independent guide to e-challan checks (Punjab & Islamabad) and M-Tag registration. Next.js 16 (App Router), Tailwind v4.

## Editing content
- **Pages:** `content/pages/*.js` (guides), `content/cities/*.js` (city pages), `content/blog/*.js` (posts), `content/site/*.js` (about/legal).
  Each file is a plain object: `title`, `description`, `h1`, `intro`, `sections`, `faqs`, `related`. Text uses a mini-markdown
  (`**bold**`, `[link](/path)`, `- lists`, `1. steps`, `| tables |`, `> note`). Shared widgets: `{{steps}}`, `{{portalButtons}}`,
  `{{vehicleHelper}}`, `{{map}}`, `{{centers}}`, `{{helpline}}`.
- **Official links & helplines:** `lib/officialLinks.js`. Use `href: null` / `number: null` until verified.
- **Site settings (email, WhatsApp, author, last-updated date):** `lib/site.js`.
- **Menu, breadcrumbs, sitemap:** `lib/routes.js`. Add new pages there.
- **M-Tag centres:** `lib/mtagCenters.js`.
- **Images:** `node scripts/generate-images.mjs` regenerates the 1200×630 WebP cards in `public/images/`.
  Real screenshots go in `public/images/screenshots/` (file names are listed in the hub page's `howTo` steps).
- **Redirects:** `next.config.mjs`.

Search the repo for `TODO(owner)` to see what still needs verifying.

## Commands
`npm run dev` · `npm run build` · `npm run lint`
