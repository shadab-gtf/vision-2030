"use client";

import type { AmbientMetric } from "@/types/neural-os";

interface SpatialWidgetsProps {
  metrics: AmbientMetric[];
}

export function SpatialWidgets({ metrics }: SpatialWidgetsProps) {
  return (
    <div className="cc-widgets">
      <header className="cc-module-header">
        <span>Predictive Field</span>
        <strong>Live utilities</strong>
      </header>
      <div className="cc-widgets__rail">
        {metrics.map((metric) => (
          <article
            key={metric.id}
            className="cc-widget"
            style={{ "--metric-intensity": metric.intensity } as React.CSSProperties}
          >
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </article>
        ))}
      </div>
      <p>14:32 · glass weather stable · next focus starts in 18 min</p>
    </div>
  );
}
