"use client";

import { SystemGlyph } from "@/components/ui/system-glyph";
import type {
  ControlToggle,
  ControlToggleId,
} from "@/system/control-center/types";

interface ConnectivityClusterProps {
  toggles: ControlToggle[];
  overrideState: Partial<Record<ControlToggleId, boolean>>;
  onToggle: (toggleId: ControlToggleId) => void;
}

export function ConnectivityCluster({
  toggles,
  overrideState,
  onToggle,
}: ConnectivityClusterProps) {
  return (
    <div className="cc-connectivity">
      <header className="cc-module-header">
        <span>Connectivity Cluster</span>
        <strong>Signal fabric</strong>
      </header>
      <div className="cc-connectivity__orbit" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="cc-connectivity__toggles">
        {toggles.map((toggle, index) => {
          const active = overrideState[toggle.id] ?? toggle.active;

          return (
            <button
              key={toggle.id}
              type="button"
              className="cc-toggle"
              aria-pressed={active}
              onClick={() => onToggle(toggle.id)}
              style={{
                "--toggle-index": index,
                "--toggle-intensity": toggle.intensity,
              } as React.CSSProperties}
            >
              <span className="cc-toggle__glyph">
                <SystemGlyph id={active ? "wave" : "bolt"} size={17} />
              </span>
              <span className="cc-toggle__label">{toggle.label}</span>
              <span className="cc-toggle__value">{toggle.value}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
