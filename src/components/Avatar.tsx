import { useMemo } from "react";
import {
  ACCESSORIES,
  CREATURES,
  SLOTS,
  SLOT_FACE_PART,
  SLOT_Z,
  mergedAnchor,
  overrideKey,
  type CreatureDef,
  type Equipped,
  type OverrideMap,
  type Slot,
} from "../config/avatarConfig";

type Props = {
  creatureId: string;
  equipped: Equipped;
  overrides?: OverrideMap;
};

const findAccessory = (slot: Slot, id: string | null | undefined) =>
  id ? ACCESSORIES[slot].find((a) => a.id === id) ?? null : null;

const describe = (creature: CreatureDef, equipped: Equipped) => {
  const worn = SLOTS
    .map((slot) => {
      const acc = findAccessory(slot, equipped[slot]);
      return acc ? `${acc.label.toLowerCase()} ${slot}` : null;
    })
    .filter(Boolean);
  return worn.length === 0
    ? creature.label
    : `${creature.label} wearing ${worn.join(", ")}`;
};

export function Avatar({ creatureId, equipped, overrides }: Props) {
  const creature = useMemo(
    () => CREATURES.find((c) => c.id === creatureId) ?? CREATURES[0],
    [creatureId],
  );

  return (
    <div
      className="avatar"
      role="img"
      aria-label={describe(creature, equipped)}
      style={{ width: creature.width, height: creature.height }}
    >
      <img
        src={creature.src}
        alt=""
        className="avatar-layer avatar-body"
        style={{
          width: creature.width,
          height: creature.height,
          zIndex: 10,
        }}
        draggable={false}
      />
      {SLOTS.map((slot) => {
        const accessory = findAccessory(slot, equipped[slot]);
        if (!accessory) return null;
        const part = SLOT_FACE_PART[slot];
        const a = mergedAnchor(
          creature.anchors[part],
          overrides?.[overrideKey(creatureId, part)],
        );
        return (
          <img
            key={slot}
            src={accessory.src}
            alt=""
            className={`avatar-layer avatar-${slot}`}
            style={{
              left: a.x,
              top: a.y,
              transform: `translate(-50%, -50%) perspective(800px) rotateX(${a.rotateX ?? 0}deg) rotateY(${a.rotateY ?? 0}deg) rotate(${a.rotation}deg) skew(${a.skewX ?? 0}deg, ${a.skewY ?? 0}deg) scale(${a.scale})`,
              zIndex: SLOT_Z[slot],
            }}
            draggable={false}
          />
        );
      })}
    </div>
  );
}
