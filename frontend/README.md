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
| `components/` | Shared pieces: header, footer, icons (`icons.tsx`, Hugeicons by name), legal page layout (`legal-page.tsx`), buttons, rise-in animation, smooth scroll, 3D scenes, count-up, feature tiles, questions list, call to action |
| `components/home/` | The home page hero and phone hand-off, phone screens, the pinned scroll story (how K-ID works) and check-in |
| `components/why/` | The Why Karevo comparison, audiences and security sections |
| `lib/` | Site links and contact details, questions and answers, art sizes, motion settings, the shared scroll listener, the 3D scenes |
| `public/art/` | 3D art from the design system (scenes, objects, pebbles); `layers/` holds each scene as see-through layers |
| `public/brand/` | Logo files |

## Motion

Built to the Karevo motion guide (version 2, 31 December 2026): words,
progress and position follow the scroll; 3D scenes and numbers run on their
own clock. Timings and easings come from the guide's tokens in `globals.css`.

- Nothing below the first screen waits to be revealed: every section is
  complete when people reach it, with or without scripts. Only the first
  screen rises in, once, as the page loads (plain CSS). There is no loading
  screen; the home page is plum behind its hero from the first frame.
- Smooth scrolling with Lenis (website only). Everything tied to scroll uses
  the one listener in `lib/scroll.ts`; inner scrolling areas need
  `data-lenis-prevent`. The header is not sticky.
- Phone hand-off: the hero phone moves slower than the page (at most 0.32 of
  its speed) and lands in the plum tile of the K-ID section, cropped by the
  tile's bottom edge. It then drops out of sight and comes back up as the
  Records phone; the screen changes while it is hidden and is loaded from the
  start, so nothing slides on either screen. The hero keeps the Figma rings
  background.
- How K-ID works: one section stays pinned while you scroll through four
  steps. Words, tag and (on phones) buttons move as one block; each step's
  room changes colour, its 3D scene builds in, floats and leaves before the
  next. When scrolling stops, words and scene finish by themselves. On phones
  it is one coloured card per step.
- Check-in: the front desk scans the visit QR and the visit starts.
- Care that follows you everywhere: on phones the cards pin one over another.
- Numbers count up once, over 2 seconds at a steady speed, from the real
  number in the page.

People who ask their device for less motion get the same pages with the
movement removed: no smooth scroll, every scene, card and number shown
complete, the phone in the hero and the tile with its own still phone, and the
four steps one under another. Without scripts the four steps are shown the
same way.

## Hosting

Vercel builds this folder (`frontend/`) as a Next.js project. `vercel.json`
sets the framework so Vercel doesn't treat it as the old Vite site.
