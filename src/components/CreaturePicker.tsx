import { CREATURES } from "../config/avatarConfig";

type Props = {
  selectedId: string;
  onSelect: (id: string) => void;
};

export function CreaturePicker({ selectedId, onSelect }: Props) {
  return (
    <div className="picker creature-picker" role="radiogroup" aria-label="Choose a creature">
      {CREATURES.map((c) => (
        <button
          key={c.id}
          type="button"
          role="radio"
          aria-checked={selectedId === c.id}
          className={`picker-tile creature-tile${selectedId === c.id ? " selected" : ""}`}
          onClick={() => onSelect(c.id)}
          title={c.label}
        >
          <img src={c.src} alt="" draggable={false} />
          <span>{c.label}</span>
        </button>
      ))}
    </div>
  );
}
