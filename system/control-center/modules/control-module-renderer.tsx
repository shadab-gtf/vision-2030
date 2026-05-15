"use client";

import type { AmbientMetric } from "@/types/neural-os";
import { ConnectivityCluster } from "@/system/control-center/modules/connectivity-cluster";
import { MediaRuntime } from "@/system/control-center/modules/media-runtime";
import { NeuralSlider } from "@/system/control-center/modules/neural-slider";
import { AssistantOrb } from "@/system/control-center/modules/assistant-orb";
import { EnvironmentControls } from "@/system/control-center/modules/environment-controls";
import { SpatialWidgets } from "@/system/control-center/modules/spatial-widgets";
import type {
  ControlModuleBlueprint,
  ControlToggleId,
} from "@/system/control-center/types";

interface ControlModuleRendererProps {
  blueprint: ControlModuleBlueprint;
  metrics: AmbientMetric[];
  overrideState: Partial<Record<ControlToggleId, boolean>>;
  onToggle: (toggleId: ControlToggleId) => void;
}

export function ControlModuleRenderer({
  blueprint,
  metrics,
  onToggle,
  overrideState,
}: ControlModuleRendererProps) {
  switch (blueprint.id) {
    case "connectivity":
      return (
        <ConnectivityCluster
          toggles={blueprint.toggles ?? []}
          overrideState={overrideState}
          onToggle={onToggle}
        />
      );
    case "media":
      return <MediaRuntime />;
    case "brightness":
      return (
        <NeuralSlider
          id="brightness"
          label="Luma"
          valueLabel="environment tint"
          initialValue={74}
        />
      );
    case "volume":
      return (
        <NeuralSlider
          id="volume"
          label="Pressure"
          valueLabel="spatial volume"
          initialValue={58}
        />
      );
    case "assistant":
      return <AssistantOrb />;
    case "environment":
      return (
        <EnvironmentControls
          toggles={blueprint.toggles ?? []}
          overrideState={overrideState}
          onToggle={onToggle}
        />
      );
    case "widgets":
      return <SpatialWidgets metrics={metrics} />;
  }
}
