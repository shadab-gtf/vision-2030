export type DeviceParadigm = "mobile" | "tablet" | "desktop";

export type IslandState = "compact" | "expanded" | "app-open";

export type AppId =
  | "neural-lens"
  | "pulse"
  | "messages"
  | "orbit"
  | "climate"
  | "studio";

export interface SpatialVector {
  x: number;
  y: number;
}

export interface SpatialVelocity extends SpatialVector {
  angular: number;
}

export interface SpatialNode {
  id: AppId;
  x: number;
  y: number;
  scale: number;
  velocity: SpatialVelocity;
  intentWeight: number;
  zDepth: number;
  interactionHeat: number;
}

export interface AppModule {
  id: AppId;
  title: string;
  shortTitle: string;
  role: string;
  signal: string;
  accent: string;
  surface: string;
  zDepth: number;
  spatial: {
    x: number;
    y: number;
    scale: number;
    intentWeight: number;
  };
  telemetry: {
    load: number;
    focus: number;
    latency: number;
  };
}

export interface LiveActivity {
  id: string;
  title: string;
  value: string;
  tone: "cyan" | "rose" | "amber" | "emerald";
}

export interface AmbientMetric {
  id: string;
  label: string;
  value: string;
  intensity: number;
}

export interface NeuralOsPayload {
  generatedAt: string;
  operator: {
    name: string;
    focusMode: string;
    biometricTone: string;
  };
  apps: AppModule[];
  liveActivities: LiveActivity[];
  ambientMetrics: AmbientMetric[];
}

export interface PointerField {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  active: boolean;
}
