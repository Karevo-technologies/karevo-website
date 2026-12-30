# Karevo website

The public website at www.karevo.id. Built with Next.js (App Router),
Tailwind CSS 4, Motion, Lenis and Hugeicons, following the Karevo design system (version 1)
and the principles of the Karevo motion guide.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

Settings live in `.env.local`; see `.env.example` for what each one does.

## Where things are

| Path | What it holds |
| --- | --- |
| `app/` | One folder per page, plus the contact form route (`app/api/contact`), icons, link preview, sitemap and robots |
| `app/globals.css` | Colours, type sizes, radii and motion settings from the design system, for light and dark |
| `components/` | Shared pieces: header, footer, icons (`icons.tsx`, Hugeicons by name), legal page layout (`legal-page.tsx`), buttons, rise-in animation, loading screen, smooth scroll, 3D scenes, count-up, feature tiles, questions list, call to action |
| `components/home/` | The home page hero, phone screens, how it works (the record thread) and check-in |
| `components/why/` | The Why Karevo comparison, audiences and security sections |
| `lib/` | Site links and contact details, questions and answers, art sizes, motion settings, the shared scroll listener, the 3D scenes |
| `public/art/` | 3D art from the design system (scenes, objects, pebbles); `layers/` holds each scene as see-through layers |
| `public/brand/` | Logo files |

## Motion

Karevo's own motion, built on the principles of the motion guide (30 December
2026): words, progress and position follow the scroll; 3D scenes and numbers
run on their own clock. Timings and easings come from the guide's tokens in
`globals.css`.

- Smooth scrolling with Lenis (website only). Everything tied to scroll uses
  the one listener in `lib/scroll.ts`; inner scrolling areas need
  `data-lenis-prevent`. The header is not sticky.
- A plum loading screen with the Karevo symbol, on the first visit only; it
  slides away within about two thirds of a second.
- Hero: the app acts out the product once (a request approved in one tap, then
  a new record arriving), and the phone and pebbles move at different speeds
  as you scroll.
- How Karevo works: a record thread draws itself down the page as you scroll;
  each step lights up and its 3D scene builds as the thread reaches it.
- Check-in: the front desk scans the visit QR and the visit starts.
- Care that follows you everywhere: on phones the cards pin one over another.
- Numbers count up once, over 2 seconds at a steady speed.

People who ask their device for less motion get the same pages with the
movement removed: no smooth scroll or loading screen, and every scene,
thread, card and number shown complete.

## Hosting

Vercel builds this folder (`frontend/`) as a Next.js project. `vercel.json`
sets the framework so Vercel doesn't treat it as the old Vite site.
