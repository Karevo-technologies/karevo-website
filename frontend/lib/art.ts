// The 3D art from the design system, with each file's real pixel size so
// images keep their shape while they load. Use the scenes only in the
// scroll story and on the K-ID page. hero-rings is the two glowing rings from
// the Figma hero background, cropped out of its flat plum (#530a39).

const art = (name: string, width: number, height: number) =>
  ({ src: `/art/${name}.webp`, width, height }) as const;

export const ART = {
  "icon-capsule": art("icon-capsule", 248, 253),
  "icon-clock": art("icon-clock", 260, 270),
  "icon-folder": art("icon-folder", 283, 257),
  "icon-heart": art("icon-heart", 273, 249),
  "icon-id": art("icon-id", 300, 243),
  "icon-key": art("icon-key", 220, 247),
  "icon-lock": art("icon-lock", 224, 287),
  "icon-shield": art("icon-shield", 230, 283),
  "pebble-coral": art("pebble-coral", 326, 325),
  "pebble-plum": art("pebble-plum", 326, 325),
  "pebble-rose": art("pebble-rose", 326, 325),
  "hero-rings": art("hero-rings", 409, 614),
} as const;

export type ArtImage = (typeof ART)[keyof typeof ART];
