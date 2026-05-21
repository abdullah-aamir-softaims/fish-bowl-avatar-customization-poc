import rainbowFish from "../assets/creatures/rainbow-fish.png";
import octopus from "../assets/creatures/octopus.png";
import turtle from "../assets/creatures/turtle.png";

export const SLOTS = ["hat", "glasses", "earrings", "hair"] as const;
export type Slot = (typeof SLOTS)[number];

export type Anchor = {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  z: number;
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
  anchors: Record<Slot, Anchor>;
};

export type AccessoryOption = {
  id: string;
  label: string;
  src: string;
};

const Z = { body: 10, hair: 15, glasses: 20, earrings: 25, hat: 30 };

export const CREATURES: CreatureDef[] = [
  {
    id: "rainbow-fish",
    label: "Rainbow Fish",
    src: rainbowFish,
    width: 400,
    height: 400,
    anchors: {
      hat: {
        x: 185,
        y: 32,
        rotation: -4,
        scale: 0.81,
        z: 30,
        skewX: -16,
        skewY: 7,
        rotateX: 5,
        rotateY: -56,
      },
      glasses: {
        x: 138,
        y: 157,
        rotation: 4,
        scale: 0.7,
        z: 20,
        skewX: -12,
        skewY: -1,
      },
      earrings: { x: 70, y: 200, rotation: 0, scale: 0.45, z: Z.earrings },
      hair: { x: 115, y: 70, rotation: 0, scale: 0.8, z: Z.hair },
    },
  },
  {
    id: "octopus",
    label: "Octopus",
    src: octopus,
    width: 400,
    height: 400,
    anchors: {
      hat: {
        x: 226,
        y: 24,
        rotation: 0,
        scale: 1,
        z: 30,
        skewX: -9,
        skewY: -1,
        rotateX: -9,
        rotateY: -28,
      },
      glasses: {
        x: 175,
        y: 167,
        rotation: 10,
        scale: 0.89,
        z: 20,
        skewX: -2,
        skewY: -1,
        rotateX: 9,
        rotateY: -37,
      },
      earrings: {
        x: 172,
        y: 260,
        rotation: -1,
        scale: 0.37,
        z: 25,
        skewX: -13,
        skewY: 2,
        rotateX: 9,
        rotateY: -34,
      },
      hair: { x: 200, y: 40, rotation: 0, scale: 1.0, z: Z.hair },
    },
  },
  {
    id: "turtle",
    label: "Turtle",
    src: turtle,
    width: 400,
    height: 400,
    anchors: {
      hat: {
        x: 215,
        y: 52,
        rotation: 13,
        scale: 0.75,
        z: 30,
        skewX: -5,
        skewY: 23,
        rotateX: 54,
      },
      glasses: {
        x: 157,
        y: 126,
        rotation: 10,
        scale: 0.75,
        z: 20,
        skewX: -9,
        skewY: 8,
        rotateX: 12,
        rotateY: -10,
      },
      earrings: {
        x: 162,
        y: 218,
        rotation: 3,
        scale: 0.27,
        z: 25,
        skewX: 8,
        skewY: 5,
        rotateX: 23,
        rotateY: -28,
      },
      hair: {
        x: 227,
        y: 63,
        rotation: 6,
        scale: 1.08,
        z: 12,
        skewX: -16,
        skewY: 35,
        rotateX: 60,
        rotateY: -11,
      },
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
const earringsFiles = import.meta.glob("../assets/accessories/earrings/*.png", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const hairFiles = import.meta.glob("../assets/accessories/hair/*.png", {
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
  glasses: toOptions(glassesFiles),
  earrings: toOptions(earringsFiles),
  hair: toOptions(hairFiles),
};

export type Equipped = Partial<Record<Slot, string | null>>;

export type AnchorOverride = Partial<
  Pick<
    Anchor,
    "x" | "y" | "rotation" | "scale" | "skewX" | "skewY" | "rotateX" | "rotateY"
  >
>;

export type OverrideMap = Record<string, AnchorOverride>;

export const overrideKey = (creatureId: string, slot: Slot) =>
  `${creatureId}:${slot}`;

export const mergedAnchor = (
  base: Anchor,
  override?: AnchorOverride,
): Anchor => ({
  ...base,
  ...(override ?? {}),
});
