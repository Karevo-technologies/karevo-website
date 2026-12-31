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
| `components/home/` | The home page hero and phone hand-off, phone screens, the pinned scroll story (how K-ID works) and check-in |
| `components/why/` | The Why Karevo comparison, audiences and security sections |
| `lib/` | Site links and contact details, questions and answers, art sizes, motion settings, the shared scroll listener, the 3D scenes |
| `public/art/` | 3D art from the design system (scenes, objects, pebbles); `layers/` holds each scene as see-through layers |
| `public/brand/` | Logo files |

## Motion

Built to the Karevo motion guide (version 1, 30 December 2026), which the team
chose on 31 December 2026: words, progress and position follow the scroll; 3D
scenes and numbers run on their own clock. Timings and easings come from the
guide's tokens in `globals.css`.

- Smooth scrolling with Lenis (website only). Everything tied to scroll uses
  the one listener in `lib/scroll.ts`; inner scrolling areas need
  `data-lenis-prevent`. The header is not sticky.
- A flat plum loading screen, on the first visit only; it lifts as soon as the
  fonts and hero art are ready, within half a second, fading over 240ms.
- Phone hand-off: the hero phone moves slower than the page (at most 0.32 of
  its speed) and lands in the plum tile of the K-ID section, cropped by the
  tile's bottom edge. On phones it then dips out of sight and comes back
  showing the Records screen. The hero keeps the Figma rings background.
- How K-ID works: one section stays pinned while you scroll through four
  steps. Each step's room changes colour, its 3D scene builds in, floats and
  clears away before the next. On phones it is one coloured card per step.
- Check-in: the front desk scans the visit QR and the visit starts.
- Care that follows you everywhere: on phones the cards pin one over another.
- Numbers count up once, over 2 seconds at a steady speed.

People who ask their device for less motion get the same pages with the
movement removed: no smooth scroll or loading screen, and every scene,
card and number shown complete. The phone stays in the hero and the tile shows
its own still phone, and the four steps are shown one under another.

## Hosting

Vercel builds this folder (`frontend/`) as a Next.js project. `vercel.json`
sets the framework so Vercel doesn't treat it as the old Vite site.
