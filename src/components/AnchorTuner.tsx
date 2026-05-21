import { useState } from "react";
import {
  ACCESSORIES,
  CREATURES,
  SLOTS,
  mergedAnchor,
  overrideKey,
  type AnchorOverride,
  type Equipped,
  type OverrideMap,
  type Slot,
} from "../config/avatarConfig";

type Field = keyof AnchorOverride;

const FIELDS: { key: Field; label: string; min: number; max: number; step: number }[] = [
  { key: "x",        label: "X",       min: 0,    max: 400, step: 1 },
  { key: "y",        label: "Y",       min: 0,    max: 400, step: 1 },
  { key: "scale",    label: "Scale",   min: 0.1,  max: 2,   step: 0.01 },
  { key: "rotation", label: "Rotate",  min: -180, max: 180, step: 1 },
  { key: "skewX",    label: "SkewX",   min: -45,  max: 45,  step: 1 },
  { key: "skewY",    label: "SkewY",   min: -45,  max: 45,  step: 1 },
  { key: "rotateX",  label: "Persp V", min: -75,  max: 75,  step: 1 },
  { key: "rotateY",  label: "Persp H", min: -75,  max: 75,  step: 1 },
];

const SLOT_LABELS: Record<Slot, string> = {
  hat: "Hat",
  glasses: "Glasses",
  earrings: "Earrings",
  hair: "Hair",
};

type Props = {
  creatureId: string;
  equipped: Equipped;
  overrides: OverrideMap;
  onChange: (next: OverrideMap) => void;
};

export function AnchorTuner({ creatureId, equipped, overrides, onChange }: Props) {
  const [copied, setCopied] = useState<string | null>(null);
  const creature = CREATURES.find((c) => c.id === creatureId);
  if (!creature) return null;

  const activeSlots = SLOTS.filter((s) => {
    const id = equipped[s];
    return id && ACCESSORIES[s].some((a) => a.id === id);
  });

  if (activeSlots.length === 0) {
    return (
      <div className="tuner-empty">
        Equip an accessory to tune its anchor.
      </div>
    );
  }

  const setField = (slot: Slot, field: Field, value: number) => {
    const k = overrideKey(creatureId, slot);
    const current = overrides[k] ?? {};
    onChange({ ...overrides, [k]: { ...current, [field]: value } });
  };

  const resetSlot = (slot: Slot) => {
    const k = overrideKey(creatureId, slot);
    const { [k]: _, ...rest } = overrides;
    onChange(rest);
  };

  const copySlot = async (slot: Slot) => {
    const merged = mergedAnchor(creature.anchors[slot], overrides[overrideKey(creatureId, slot)]);
    const obj: Record<string, number> = {
      x: Math.round(merged.x),
      y: Math.round(merged.y),
      rotation: Math.round(merged.rotation),
      scale: Math.round(merged.scale * 100) / 100,
      z: merged.z,
    };
    if (merged.skewX !== undefined && merged.skewX !== 0) obj.skewX = Math.round(merged.skewX);
    if (merged.skewY !== undefined && merged.skewY !== 0) obj.skewY = Math.round(merged.skewY);
    if (merged.rotateX !== undefined && merged.rotateX !== 0) obj.rotateX = Math.round(merged.rotateX);
    if (merged.rotateY !== undefined && merged.rotateY !== 0) obj.rotateY = Math.round(merged.rotateY);
    const json = JSON.stringify(obj).replace(/"(\w+)":/g, "$1: ").replace(/,/g, ", ");
    await navigator.clipboard.writeText(`${slot}: ${json},`);
    setCopied(slot);
    setTimeout(() => setCopied((c) => (c === slot ? null : c)), 1500);
  };

  return (
    <div className="tuner">
      <p className="tuner-hint">
        Adjust live, then <strong>Copy</strong> to paste back into <code>avatarConfig.ts</code>.
      </p>
      {activeSlots.map((slot) => {
        const base = creature.anchors[slot];
        const merged = mergedAnchor(base, overrides[overrideKey(creatureId, slot)]);
        const dirty = overrides[overrideKey(creatureId, slot)] !== undefined;
        return (
          <div key={slot} className="tuner-slot">
            <div className="tuner-slot-head">
              <span className="tuner-slot-title">{SLOT_LABELS[slot]}</span>
              <div className="tuner-slot-actions">
                <button
                  type="button"
                  className="tuner-btn"
                  onClick={() => resetSlot(slot)}
                  disabled={!dirty}
                  title="Revert to config defaults"
                >
                  Reset
                </button>
                <button
                  type="button"
                  className="tuner-btn primary"
                  onClick={() => copySlot(slot)}
                  title="Copy this slot's anchor as JSON"
                >
                  {copied === slot ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
            {FIELDS.map((f) => {
              const value = (merged as Record<string, number | undefined>)[f.key] ?? 0;
              return (
                <label key={f.key} className="tuner-row">
                  <span className="tuner-field-label">{f.label}</span>
                  <input
                    type="range"
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    value={value}
                    onChange={(e) => setField(slot, f.key, Number(e.target.value))}
                  />
                  <input
                    type="number"
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    value={value}
                    className="tuner-number"
                    onChange={(e) => setField(slot, f.key, Number(e.target.value))}
                  />
                </label>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
