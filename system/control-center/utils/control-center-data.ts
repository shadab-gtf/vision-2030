import {
  controlCenterDepth,
  type ControlModuleBlueprint,
} from "@/system/control-center/types";

export const controlCenterModules: ControlModuleBlueprint[] = [
  {
    id: "connectivity",
    title: "Mesh",
    role: "adaptive signal fabric",
    tone: "cyan",
    accent: "#7df9ff",
    intentWeight: 0.96,
    zDepth: controlCenterDepth.floatingControls,
    initial: {
      mobile: { x: 0.08, y: 0.16, width: 0.84, height: 0.25, scale: 1 },
      tablet: { x: 0.08, y: 0.16, width: 0.4, height: 0.32, scale: 1 },
      desktop: { x: 0.14, y: 0.16, width: 0.27, height: 0.33, scale: 1 },
    },
    toggles: [
      { id: "wifi", label: "WiFi", value: "7E mesh", active: true, intensity: 0.88 },
      { id: "bluetooth", label: "Blue", value: "nearfield", active: true, intensity: 0.74 },
      { id: "cellular", label: "Cell", value: "8G", active: true, intensity: 0.82 },
      { id: "airdrop", label: "Drop", value: "trusted", active: true, intensity: 0.7 },
      { id: "satellite", label: "Sat", value: "standby", active: false, intensity: 0.42 },
      { id: "quantum", label: "Relay", value: "sim", active: true, intensity: 0.63 },
    ],
  },
  {
    id: "media",
    title: "Pulse Runtime",
    role: "spatial audio body",
    tone: "rose",
    accent: "#ff7ab6",
    intentWeight: 0.82,
    zDepth: controlCenterDepth.activeInteractiveLayer,
    initial: {
      mobile: { x: 0.1, y: 0.45, width: 0.8, height: 0.18, scale: 0.98 },
      tablet: { x: 0.53, y: 0.17, width: 0.38, height: 0.25, scale: 0.98 },
      desktop: { x: 0.45, y: 0.16, width: 0.31, height: 0.25, scale: 0.98 },
    },
  },
  {
    id: "brightness",
    title: "Luma",
    role: "neural brightness membrane",
    tone: "amber",
    accent: "#ffd166",
    intentWeight: 0.78,
    zDepth: controlCenterDepth.floatingControls,
    initial: {
      mobile: { x: 0.08, y: 0.66, width: 0.4, height: 0.2, scale: 0.96 },
      tablet: { x: 0.08, y: 0.54, width: 0.39, height: 0.22, scale: 0.96 },
      desktop: { x: 0.14, y: 0.56, width: 0.22, height: 0.23, scale: 0.96 },
    },
  },
  {
    id: "volume",
    title: "Pressure",
    role: "ambient volume surface",
    tone: "emerald",
    accent: "#8fffcb",
    intentWeight: 0.72,
    zDepth: controlCenterDepth.floatingControls,
    initial: {
      mobile: { x: 0.52, y: 0.66, width: 0.4, height: 0.2, scale: 0.96 },
      tablet: { x: 0.52, y: 0.48, width: 0.39, height: 0.28, scale: 0.96 },
      desktop: { x: 0.4, y: 0.55, width: 0.22, height: 0.24, scale: 0.96 },
    },
  },
  {
    id: "assistant",
    title: "Oracle",
    role: "contextual AI orb",
    tone: "violet",
    accent: "#b892ff",
    intentWeight: 0.9,
    zDepth: controlCenterDepth.neuralPriorityOverlay,
    initial: {
      mobile: { x: 0.27, y: 0.86, width: 0.46, height: 0.13, scale: 1 },
      tablet: { x: 0.36, y: 0.8, width: 0.28, height: 0.16, scale: 1 },
      desktop: { x: 0.7, y: 0.5, width: 0.18, height: 0.28, scale: 1 },
    },
  },
  {
    id: "environment",
    title: "Environment",
    role: "thermal and awareness stack",
    tone: "lime",
    accent: "#c3f73a",
    intentWeight: 0.66,
    zDepth: controlCenterDepth.floatingControls,
    initial: {
      mobile: { x: 0.08, y: 1.02, width: 0.84, height: 0.2, scale: 0.94 },
      tablet: { x: 0.09, y: 0.82, width: 0.24, height: 0.15, scale: 0.94 },
      desktop: { x: 0.66, y: 0.16, width: 0.23, height: 0.25, scale: 0.94 },
    },
    toggles: [
      { id: "focus", label: "Focus", value: "deep", active: true, intensity: 0.9 },
      { id: "sleep", label: "Sleep", value: "aware", active: false, intensity: 0.34 },
      { id: "awareness", label: "Aware", value: "room", active: true, intensity: 0.76 },
      { id: "thermal", label: "Thermal", value: "cool", active: true, intensity: 0.48 },
      { id: "battery", label: "Battery", value: "91%", active: true, intensity: 0.82 },
    ],
  },
  {
    id: "widgets",
    title: "Predictive Field",
    role: "clock, weather, calendar, shortcuts",
    tone: "white",
    accent: "#ffffff",
    intentWeight: 0.64,
    zDepth: controlCenterDepth.activeInteractiveLayer,
    initial: {
      mobile: { x: 0.09, y: 1.26, width: 0.82, height: 0.24, scale: 0.94 },
      tablet: { x: 0.67, y: 0.8, width: 0.24, height: 0.16, scale: 0.94 },
      desktop: { x: 0.16, y: 0.84, width: 0.72, height: 0.12, scale: 0.94 },
    },
  },
];

export function getControlCenterModule(
  id: ControlModuleBlueprint["id"],
): ControlModuleBlueprint {
  const controlModule = controlCenterModules.find((candidate) => candidate.id === id);

  if (!controlModule) {
    throw new Error(`Unknown control center module: ${id}`);
  }

  return controlModule;
}
