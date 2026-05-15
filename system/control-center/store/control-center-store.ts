"use client";

import { create } from "zustand";
import type {
  ControlCenterOpenSource,
  ControlModuleId,
  ControlToggleId,
} from "@/system/control-center/types";

interface ControlCenterStore {
  isOpen: boolean;
  openness: number;
  activeModuleId: ControlModuleId | null;
  openSource: ControlCenterOpenSource | null;
  gestureVelocity: number;
  toggles: Partial<Record<ControlToggleId, boolean>>;
  open: (source: ControlCenterOpenSource, velocity?: number) => void;
  close: () => void;
  setOpenness: (openness: number) => void;
  focusModule: (moduleId: ControlModuleId | null) => void;
  toggleControl: (toggleId: ControlToggleId) => void;
}

export const useControlCenterStore = create<ControlCenterStore>((set) => ({
  isOpen: false,
  openness: 0,
  activeModuleId: null,
  openSource: null,
  gestureVelocity: 0,
  toggles: {},
  open: (openSource, gestureVelocity = 0) =>
    set({
      isOpen: true,
      openness: 1,
      openSource,
      gestureVelocity,
    }),
  close: () =>
    set({
      isOpen: false,
      openness: 0,
      activeModuleId: null,
      openSource: null,
      gestureVelocity: 0,
    }),
  setOpenness: (openness) => set({ openness }),
  focusModule: (activeModuleId) => set({ activeModuleId }),
  toggleControl: (toggleId) =>
    set((state) => ({
      toggles: {
        ...state.toggles,
        [toggleId]: !state.toggles[toggleId],
      },
    })),
}));
