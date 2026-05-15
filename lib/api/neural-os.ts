import "server-only";

import { cache } from "react";
import { depth } from "@/tokens/depth";
import type { NeuralOsPayload } from "@/types/neural-os";

export const getNeuralOsData = cache(async (): Promise<NeuralOsPayload> => {
  await new Promise((resolve) => {
    setTimeout(resolve, 90);
  });

  return {
    generatedAt: new Date().toISOString(),
    operator: {
      name: "Ava",
      focusMode: "Ambient Neural Flow",
      biometricTone: "calm-responsive",
    },
    apps: [
      {
        id: "neural-lens",
        title: "Neural Lens",
        shortTitle: "Lens",
        role: "gaze-aware spatial camera",
        signal: "3.8 ms intent lock",
        accent: "#7df9ff",
        surface: "cyan",
        zDepth: depth.elevatedGlass,
        spatial: { x: 0.23, y: 0.34, scale: 1.02, intentWeight: 0.92 },
        telemetry: { load: 37, focus: 92, latency: 3.8 },
      },
      {
        id: "pulse",
        title: "Pulse",
        shortTitle: "Pulse",
        role: "bio-adaptive audio field",
        signal: "live harmonic mix",
        accent: "#ff7ab6",
        surface: "rose",
        zDepth: depth.floatingLayer,
        spatial: { x: 0.68, y: 0.28, scale: 0.98, intentWeight: 0.76 },
        telemetry: { load: 22, focus: 71, latency: 5.4 },
      },
      {
        id: "messages",
        title: "Messages",
        shortTitle: "Msg",
        role: "predictive conversation layer",
        signal: "2 replies staged",
        accent: "#8fffcb",
        surface: "emerald",
        zDepth: depth.focusSurface,
        spatial: { x: 0.34, y: 0.62, scale: 0.96, intentWeight: 0.84 },
        telemetry: { load: 19, focus: 78, latency: 4.1 },
      },
      {
        id: "orbit",
        title: "Orbit",
        shortTitle: "Orbit",
        role: "priority constellation planner",
        signal: "6 tasks in stable orbit",
        accent: "#ffd166",
        surface: "amber",
        zDepth: depth.elevatedGlass,
        spatial: { x: 0.75, y: 0.62, scale: 1, intentWeight: 0.68 },
        telemetry: { load: 31, focus: 64, latency: 6.2 },
      },
      {
        id: "climate",
        title: "Climate Skin",
        shortTitle: "Air",
        role: "environmental lighting reactor",
        signal: "room tint sampled",
        accent: "#c3f73a",
        surface: "lime",
        zDepth: depth.floatingLayer,
        spatial: { x: 0.15, y: 0.74, scale: 0.9, intentWeight: 0.58 },
        telemetry: { load: 16, focus: 54, latency: 7.3 },
      },
      {
        id: "studio",
        title: "Spatial Studio",
        shortTitle: "Studio",
        role: "liquid workspace renderer",
        signal: "shader pass throttled",
        accent: "#b892ff",
        surface: "violet",
        zDepth: depth.focusSurface,
        spatial: { x: 0.55, y: 0.78, scale: 0.94, intentWeight: 0.62 },
        telemetry: { load: 44, focus: 69, latency: 8.6 },
      },
    ],
    liveActivities: [
      { id: "music", title: "Pulse", value: "neural mix", tone: "rose" },
      { id: "timer", title: "Focus", value: "24:18", tone: "cyan" },
      { id: "sync", title: "Cloud Mesh", value: "stable", tone: "emerald" },
    ],
    ambientMetrics: [
      { id: "intent", label: "Intent", value: "94%", intensity: 0.94 },
      { id: "depth", label: "Depth", value: "8 layers", intensity: 0.72 },
      { id: "thermal", label: "Thermal", value: "cool", intensity: 0.38 },
      { id: "motion", label: "Motion", value: "adaptive", intensity: 0.81 },
    ],
  };
});
