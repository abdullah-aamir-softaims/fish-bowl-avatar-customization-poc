import { useState } from "react";
import { Avatar } from "./components/Avatar";
import { CreaturePicker } from "./components/CreaturePicker";
import { SlotPicker } from "./components/SlotPicker";
import { AnchorTuner } from "./components/AnchorTuner";
import {
  CREATURES,
  FACE_PARTS,
  FACE_PART_LABELS,
  FACE_PART_SLOTS,
  type Equipped,
  type OverrideMap,
} from "./config/avatarConfig";

export default function App() {
  const [creatureId, setCreatureId] = useState(CREATURES[0].id);
  const [equipped, setEquipped] = useState<Equipped>({
    hat: null,
    hair: null,
    glasses: null,
    bowtie: null,
  });
  const [overrides, setOverrides] = useState<OverrideMap>({});

  return (
    <div className="app">
      <header className="app-header">
        <h1>Sea Creature Avatar Customizer</h1>
        <p>Pick a creature, then equip accessories per slot.</p>
      </header>

      <div className="layout">
        <div className="stage-column">
          <section className="stage" aria-label="Avatar preview">
            <Avatar creatureId={creatureId} equipped={equipped} overrides={overrides} />
          </section>

          <section className="control-section">
            <h2>Creature</h2>
            <CreaturePicker selectedId={creatureId} onSelect={setCreatureId} />
          </section>
        </div>

        <aside className="controls">
          <section className="control-section">
            <h2>Tune Anchors</h2>
            <AnchorTuner
              creatureId={creatureId}
              equipped={equipped}
              overrides={overrides}
              onChange={setOverrides}
            />
          </section>

          <section className="control-section">
            <h2>Accessories</h2>
            {FACE_PARTS.map((part) => (
              <div key={part} className="face-part-group">
                <h3 className="face-part-label">{FACE_PART_LABELS[part]}</h3>
                {FACE_PART_SLOTS[part].map((slot) => (
                  <SlotPicker
                    key={slot}
                    slot={slot}
                    selectedId={equipped[slot] ?? null}
                    onSelect={(id) =>
                      setEquipped((e) => {
                        // Only one accessory active per category: clear the
                        // sibling slots in this face part when equipping one.
                        const next = { ...e, [slot]: id };
                        if (id !== null) {
                          for (const sibling of FACE_PART_SLOTS[part]) {
                            if (sibling !== slot) next[sibling] = null;
                          }
                        }
                        return next;
                      })
                    }
                  />
                ))}
              </div>
            ))}
          </section>
        </aside>
      </div>
    </div>
  );
}
