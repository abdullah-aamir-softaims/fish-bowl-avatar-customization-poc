import rainbowFish from "../assets/creatures/rainbow-fish.png";
import octopus from "../assets/creatures/octopus.png";
import turtle from "../assets/creatures/turtle.png";

export const SLOTS = ["hat", "hair", "glasses", "bowtie"] as const;
export type Slot = (typeof SLOTS)[number];

export const SLOT_LABELS: Record<Slot, string> = {
  hat: "Hat",
  hair: "Hair",
  glasses: "Glasses",
  bowtie: "Bow Tie",
};

// Face-part categories group the accessory slots by where they sit on the creature.
// Accessories are anchored per face part, so every slot in a category shares one anchor.
export const FACE_PARTS = ["head", "eyes", "neck"] as const;
export type FacePart = (typeof FACE_PARTS)[number];

export const FACE_PART_LABELS: Record<FacePart, string> = {
  head: "Head",
  eyes: "Eyes",
  neck: "Neck",
};

export const FACE_PART_SLOTS: Record<FacePart, Slot[]> = {
  head: ["hat", "hair"],
  eyes: ["glasses"],
  neck: ["bowtie"],
};

export const SLOT_FACE_PART: Record<Slot, FacePart> = {
  hat: "head",
  hair: "head",
  glasses: "eyes",
  bowtie: "neck",
};

// Stacking order is per slot, independent of the shared face-part anchor.
export const SLOT_Z: Record<Slot, number> = {
  hair: 15,
  glasses: 20,
  bowtie: 22,
  hat: 30,
};

export type Anchor = {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  skewX?: number;
  skewY?: number;
  rotateX?: number;
  rotateY?: number;
};

export type CreatureDef = {
  id: string;
  label: string;
  src: string;
  width: number;
  height: number;
  anchors: Record<FacePart, Anchor>;
};

export type AccessoryOption = {
  id: string;
  label: string;
  src: string;
};

export const CREATURES: CreatureDef[] = [
  {
    id: "rainbow-fish",
    label: "Rainbow Fish",
    src: rainbowFish,
    width: 400,
    height: 400,
    anchors: {
      head: {
        x: 185,
        y: 32,
        rotation: -4,
        scale: 0.81,
        skewX: -16,
        skewY: 7,
        rotateX: 5,
        rotateY: -56,
      },
      eyes: {
        x: 138,
        y: 157,
        rotation: 4,
        scale: 0.7,
        skewX: -12,
        skewY: -1,
      },
      neck: { x: 138, y: 225, rotation: 0, scale: 0.5 },
    },
  },
  {
    id: "octopus",
    label: "Octopus",
    src: octopus,
    width: 400,
    height: 400,
    anchors: {
      head: {
        x: 226,
        y: 24,
        rotation: 0,
        scale: 1,
        skewX: -9,
        skewY: -1,
        rotateX: -9,
        rotateY: -28,
      },
      eyes: {
        x: 175,
        y: 167,
        rotation: 10,
        scale: 0.89,
        skewX: -2,
        skewY: -1,
        rotateX: 9,
        rotateY: -37,
      },
      neck: { x: 175, y: 305, rotation: 0, scale: 0.55 },
    },
  },
  {
    id: "turtle",
    label: "Turtle",
    src: turtle,
    width: 400,
    height: 400,
    anchors: {
      head: {
        x: 215,
        y: 52,
        rotation: 13,
        scale: 0.75,
        skewX: -5,
        skewY: 23,
        rotateX: 54,
      },
      eyes: {
        x: 157,
        y: 126,
        rotation: 10,
        scale: 0.75,
        skewX: -9,
        skewY: 8,
        rotateX: 12,
        rotateY: -10,
      },
      neck: { x: 160, y: 258, rotation: 0, scale: 0.5 },
    },
  },
];

const hatFiles = import.meta.glob("../assets/accessories/hat/*.png", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const glassesFiles = import.meta.glob("../assets/accessories/glasses/*.png", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const hairFiles = import.meta.glob("../assets/accessories/hair/*.png", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const bowtieFiles = import.meta.glob("../assets/accessories/bowtie/*.png", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const toOptions = (files: Record<string, string>): AccessoryOption[] =>
  Object.entries(files)
    .map(([path, src]) => {
      const id = path
        .split("/")
        .pop()!
        .replace(/\.png$/, "");
      const label = id
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      return { id, label, src };
    })
    .sort((a, b) => a.id.localeCompare(b.id));

export const ACCESSORIES: Record<Slot, AccessoryOption[]> = {
  hat: toOptions(hatFiles),
  hair: toOptions(hairFiles),
  glasses: toOptions(glassesFiles),
  bowtie: toOptions(bowtieFiles),
};

export type Equipped = Partial<Record<Slot, string | null>>;

export type AnchorOverride = Partial<
  Pick<
    Anchor,
    "x" | "y" | "rotation" | "scale" | "skewX" | "skewY" | "rotateX" | "rotateY"
  >
>;

export type OverrideMap = Record<string, AnchorOverride>;

export const overrideKey = (creatureId: string, part: FacePart) =>
  `${creatureId}:${part}`;

export const mergedAnchor = (
  base: Anchor,
  override?: AnchorOverride,
): Anchor => ({
  ...base,
  ...(override ?? {}),
});
