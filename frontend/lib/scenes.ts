// The four 3D scenes, each a stack of see-through layers (public/art/layers,
// 900 by 900, made for Karevo). Each layer has the centre of its object, so
// it moves where it sits rather than from the middle of the picture. The
// ground is the scene colour from the design system.

export type SceneKey = "id" | "records" | "access" | "care";
export type LayerName = "stage" | "main" | "a" | "b";

export type Scene = {
  ground: string;
  layers: Array<[LayerName, string]>;
};

export const SCENES: Record<SceneKey, Scene> = {
  id: {
    ground: "bg-scene-rose",
    layers: [
      ["stage", "51% 67%"],
      ["main", "50% 32%"],
      ["a", "17% 27%"],
      ["b", "82% 53%"],
    ],
  },
  records: {
    ground: "bg-scene-peach",
    layers: [
      ["stage", "51% 69%"],
      ["main", "50% 39%"],
      ["a", "16% 44%"],
      ["b", "85% 56%"],
    ],
  },
  access: {
    ground: "bg-scene-plum",
    layers: [
      ["stage", "51% 50%"],
      ["main", "50% 46%"],
      ["a", "77% 47%"],
    ],
  },
  care: {
    ground: "bg-scene-sand",
    layers: [
      ["stage", "51% 61%"],
      ["main", "52% 35%"],
      ["a", "77% 30%"],
      ["b", "25% 46%"],
    ],
  },
};
