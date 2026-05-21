import { useState } from "react";
import { Avatar } from "./components/Avatar";
import { CreaturePicker } from "./components/CreaturePicker";
import { SlotPicker } from "./components/SlotPicker";
import { AnchorTuner } from "./components/AnchorTuner";
import {
  CREATURES,
  SLOTS,
  type Equipped,
  type OverrideMap,
} from "./config/avatarConfig";

export default function App() {
  const [creatureId, setCreatureId] = useState(CREATURES[0].id);
  const [equipped, setEquipped] = useState<Equipped>({
    hat: null,
    glasses: null,
    earrings: null,
    hair: null,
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
            {SLOTS.map((slot) => (
              <SlotPicker
                key={slot}
                slot={slot}
                selectedId={equipped[slot] ?? null}
                onSelect={(id) => setEquipped((e) => ({ ...e, [slot]: id }))}
              />
            ))}
          </section>
        </aside>
      </div>
    </div>
  );
}
