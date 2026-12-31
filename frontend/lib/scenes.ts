// The four 3D scenes, each a stack of see-through layers (public/art/layers,
// 900 by 900, made for Karevo). Each layer has the centre of its object, so it
// grows and shrinks where it sits rather than from the middle of the picture.
// The room colours come from the motion guide; the ground is the flat scene
// colour from the design system, used behind the still pictures.

export type SceneKey = "id" | "records" | "access" | "care";
export type LayerName = "stage" | "main" | "a" | "b";

export type Scene = {
  /** Room colour, top to bottom. */
  room: [string, string];
  /** Dark rooms take white words. */
  dark?: boolean;
  ground: string;
  layers: Array<[LayerName, string]>;
};

export const SCENES: Record<SceneKey, Scene> = {
  id: {
    room: ["#F8A1AF", "#FFC5D4"],
    ground: "bg-scene-rose",
    layers: [
      ["stage", "51% 67%"],
      ["main", "50% 32%"],
      ["a", "17% 27%"],
      ["b", "82% 53%"],
    ],
  },
  records: {
    room: ["#FFC0A6", "#FFE5CB"],
    ground: "bg-scene-peach",
    layers: [
      ["stage", "51% 69%"],
      ["main", "50% 39%"],
      ["a", "16% 44%"],
      ["b", "85% 56%"],
    ],
  },
  access: {
    room: ["#5F2241", "#7C3257"],
    dark: true,
    ground: "bg-scene-plum",
    layers: [
      ["stage", "51% 50%"],
      ["main", "50% 46%"],
      ["a", "77% 47%"],
    ],
  },
  care: {
    room: ["#F3D2AE", "#FFF7D2"],
    ground: "bg-scene-sand",
    layers: [
      ["stage", "51% 61%"],
      ["main", "52% 35%"],
      ["a", "77% 30%"],
      ["b", "25% 46%"],
    ],
  },
};
