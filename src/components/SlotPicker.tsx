import { ACCESSORIES, type Slot } from "../config/avatarConfig";

type Props = {
  slot: Slot;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

const SLOT_LABELS: Record<Slot, string> = {
  hat: "Hat",
  glasses: "Glasses",
  earrings: "Earrings",
  hair: "Hair",
};

export function SlotPicker({ slot, selectedId, onSelect }: Props) {
  const options = ACCESSORIES[slot];

  return (
    <div className="picker slot-picker">
      <div className="slot-label">{SLOT_LABELS[slot]}</div>
      {options.length === 0 ? (
        <div className="slot-empty">
          Drop PNGs into <code>src/assets/accessories/{slot}/</code>
        </div>
      ) : (
        <div className="slot-options" role="radiogroup" aria-label={SLOT_LABELS[slot]}>
          <button
            type="button"
            role="radio"
            aria-checked={selectedId === null}
            className={`picker-tile${selectedId === null ? " selected" : ""}`}
            onClick={() => onSelect(null)}
            title="None"
          >
            <span className="slot-none">∅</span>
            <span>None</span>
          </button>
          {options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={selectedId === opt.id}
              className={`picker-tile${selectedId === opt.id ? " selected" : ""}`}
              onClick={() => onSelect(opt.id)}
              title={opt.label}
            >
              <img src={opt.src} alt="" draggable={false} />
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
