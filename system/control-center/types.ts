import type { DeviceParadigm, PointerField } from "@/types/neural-os";

export const controlCenterDepth = {
  atmosphericBackground: -500,
  blurredApplications: -200,
  inactiveUI: -50,
  controlCenterBase: 400,
  floatingControls: 700,
  activeInteractiveLayer: 1000,
  neuralPriorityOverlay: 1500,
  immersiveSystemFocus: 2500,
} as const;

export type ControlCenterDepthMarker = keyof typeof controlCenterDepth;

export type ControlCenterOpenSource =
  | "edge-gesture"
  | "dynamic-island"
  | "floating-command"
  | "desktop-command";

export type ControlModuleId =
  | "connectivity"
  | "media"
  | "brightness"
  | "volume"
  | "assistant"
  | "environment"
  | "widgets";

export type ControlToggleId =
  | "wifi"
  | "bluetooth"
  | "cellular"
  | "airdrop"
  | "satellite"
  | "quantum"
  | "focus"
  | "sleep"
  | "awareness"
  | "thermal"
  | "battery";

export type ControlTone =
  | "cyan"
  | "rose"
  | "amber"
  | "emerald"
  | "violet"
  | "lime"
  | "white";

export interface ControlToggle {
  id: ControlToggleId;
  label: string;
  value: string;
  active: boolean;
  intensity: number;
}

export interface ControlModuleBlueprint {
  id: ControlModuleId;
  title: string;
  role: string;
  tone: ControlTone;
  accent: string;
  initial: Record<
    DeviceParadigm,
    {
      x: number;
      y: number;
      width: number;
      height: number;
      scale: number;
    }
  >;
  intentWeight: number;
  zDepth: number;
  toggles?: ControlToggle[];
}

export interface ControlModuleNode {
  id: ControlModuleId;
  x: number;
  y: number;
  width: number;
  height: number;
  scale: number;
  velocity: {
    x: number;
    y: number;
    angular: number;
  };
  interactionHeat: number;
  intentWeight: number;
  zDepth: number;
}

export interface ControlCenterViewport {
  width: number;
  height: number;
}

export interface ControlPhysicsInput {
  blueprints: ControlModuleBlueprint[];
  device: DeviceParadigm;
  pointer: PointerField;
  viewport: ControlCenterViewport;
  activeModuleId: ControlModuleId | null;
  openness: number;
  motionScale: number;
}
