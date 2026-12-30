# Trendy Q Marketing

[![Deploy Next.js site to Pages](https://github.com/tiny-showcase-soo/trendy-q-marketing-4/actions/workflows/nextjs.yml/badge.svg)](https://github.com/tiny-showcase-soo/trendy-q-marketing-4/actions/workflows/nextjs.yml)

Static marketing website for **Trendy Q Marketing** — a Malaysian health, wellness & beauty products company offering free shipping within Malaysia.

**Live site:** https://tiny-showcase-soo.github.io/trendy-q-marketing-4/  
**Shop:** https://system.trendyqmarketing.com/

## Tech Stack

- [Next.js 15](https://nextjs.org) (App Router) + [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com) (installed; most styling is hand-written CSS)
- [GSAP](https://gsap.com) (ScrollTrigger, SplitText, ScrollSmoother) + [Lenis](https://lenis.darkroom.engineering) smooth scrolling
- Static export (`output: 'export'`) — no server required

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout (parallel @navigation + @footer slots)
│   ├── page.tsx             # Home: Banner, Quote, Product, Contact
│   ├── about/page.tsx       # Mission, Vision, Values, Phoenix
│   ├── pp/page.tsx          # Privacy policy (placeholder)
│   ├── rp/page.tsx          # Refund policy (placeholder)
│   ├── tc/page.tsx          # Terms & conditions (placeholder)
│   ├── @navigation/         # Navbar + dropdown (parallel route)
│   ├── @footer/             # Footer (parallel route)
│   └── index.css            # Global styles (EB Garamond, resets)
└── components/
    ├── Home/                # Banner, Quote, Product, Contact
    ├── About/               # Mission, Vision, Value, Phoenix
    └── Navigation/          # navbar, dropdown
```

## Getting Started

**Prerequisites:** Node.js 20+

```bash
npm ci          # install dependencies
npm run dev     # start dev server (Turbopack)
```

Open http://localhost:3000 in your browser.

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Dev server with hot reload           |
| `npm run build` | Production build → static `out/`     |
| `npm start`     | Serve the production build           |
| `npm run lint`  | Run ESLint                           |

## Building

```bash
npm run build
```

The site is fully static — the build outputs to `out/`. Preview it locally:

```bash
npx serve out
```

## Deployment (GitHub Pages)

Deployment is automated via GitHub Actions (`.github/workflows/nextjs.yml`):

1. **One-time setup:** repo **Settings → Pages → Build and deployment → Source** → select **GitHub Actions**
2. Push to the `main` branch (or run the workflow manually via **Actions → Deploy Next.js site to Pages → Run workflow**)
3. The workflow runs `npm ci` + `next build`, then publishes `out/` with `actions/deploy-pages`

Notes:

- The site is served at the project URL `https://tiny-showcase-soo.github.io/trendy-q-marketing-4/`. The `NEXT_PUBLIC_BASE_PATH` env var is set only in CI so the `/trendy-q-marketing-4` prefix is applied at build time; local builds use an empty base path.
- To use a custom domain instead, add a `CNAME` file in `public/`, point DNS at GitHub Pages, and drop the `NEXT_PUBLIC_BASE_PATH` env var from the workflow.

## Known Gaps

- `/pp`, `/rp`, `/tc` (privacy / refund / terms) are empty placeholders
- `p5` and `matter-js` are installed but unused (`src/components/About/p5.tsx` is fully commented out)
- The footer "LOGIN & SHOP" link has an empty `href`

## Contact

- Email: admin@trendyqmarketing.com
- WhatsApp: +60 19-996 3139
- Facebook: [Trendy Q Marketing](https://www.facebook.com/profile.php?id=61568532200587)
