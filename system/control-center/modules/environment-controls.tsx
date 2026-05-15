"use client";

import type {
  ControlToggle,
  ControlToggleId,
} from "@/system/control-center/types";

interface EnvironmentControlsProps {
  toggles: ControlToggle[];
  overrideState: Partial<Record<ControlToggleId, boolean>>;
  onToggle: (toggleId: ControlToggleId) => void;
}

export function EnvironmentControls({
  toggles,
  overrideState,
  onToggle,
}: EnvironmentControlsProps) {
  return (
    <div className="cc-environment">
      <header className="cc-module-header">
        <span>Environment</span>
        <strong>Ambient intelligence</strong>
      </header>
      <div className="cc-environment__controls">
        {toggles.map((toggle) => {
          const active = overrideState[toggle.id] ?? toggle.active;

          return (
            <button
              key={toggle.id}
              type="button"
              className="cc-env-button"
              aria-pressed={active}
              onClick={() => onToggle(toggle.id)}
            >
              <span>{toggle.label}</span>
              <strong>{active ? toggle.value : "dim"}</strong>
            </button>
          );
        })}
      </div>
      <svg className="cc-environment__mesh" viewBox="0 0 320 90" aria-hidden="true">
        <path
          d="M8 66 C 58 12, 98 84, 150 38 S 240 18, 312 56"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.6"
        />
        <path
          d="M28 76 C 76 38, 118 94, 178 50 S 244 42, 292 28"
          fill="none"
          opacity="0.45"
          stroke="currentColor"
          strokeDasharray="4 8"
          strokeLinecap="round"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
