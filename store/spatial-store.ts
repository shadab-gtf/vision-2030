"use client";

import { create } from "zustand";
import type { AppId, DeviceParadigm, IslandState } from "@/types/neural-os";

interface SpatialStore {
  activeAppId: AppId | null;
  device: DeviceParadigm;
  islandState: IslandState;
  setDevice: (device: DeviceParadigm) => void;
  expandIsland: () => void;
  compactIsland: () => void;
  openApp: (appId: AppId) => void;
  closeApp: () => void;
}

export const useSpatialStore = create<SpatialStore>((set) => ({
  activeAppId: null,
  device: "desktop",
  islandState: "compact",
  setDevice: (device) => set({ device }),
  expandIsland: () =>
    set((state) => ({
      islandState: state.islandState === "expanded" ? "compact" : "expanded",
    })),
  compactIsland: () => set({ islandState: "compact" }),
  openApp: (activeAppId) => set({ activeAppId, islandState: "app-open" }),
  closeApp: () => set({ activeAppId: null, islandState: "compact" }),
}));
