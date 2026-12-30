// Motion settings from the design system and the motion guide (30 December
// 2026): things settle into place, quick to start and gentle to stop, never
// bouncing. The same values are CSS variables in app/globals.css.

/** Timing tokens, in seconds. */
export const TIME = {
  fast: 0.12, // hover, press, focus
  base: 0.24, // tabs, menus, dialogs, toasts
  slow: 0.6, // content arriving on the website
  room: 0.16, // a story room changing colour
  clear: 0.32, // a scene clearing away
  build: 0.7, // a scene building in
  count: 2, // a number counting up
  float: 4, // a floating object, one way
} as const;

/** ease-out: everything that arrives. */
export const EASE_OUT = [0.2, 0.8, 0.2, 1] as const;
/** ease-in: a scene leaving. */
export const EASE_IN = [0.6, 0, 0.9, 0.4] as const;
/** ease-in-out: everything that floats. */
export const EASE_IN_OUT = [0.45, 0, 0.55, 1] as const;

/** A spring with no overshoot, for anything that responds to a tap or drag. */
export const SPRING = { type: "spring", bounce: 0, duration: 0.5 } as const;

/** A quicker spring for presses and small state changes (time-base). */
export const SPRING_FAST = { type: "spring", bounce: 0, duration: TIME.base } as const;

/** Reveal: up 28px from a slight blur over 600ms, 90ms between items. */
export const REVEAL_STEP = 0.09;
export const REVEAL_DURATION = TIME.slow;

export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
