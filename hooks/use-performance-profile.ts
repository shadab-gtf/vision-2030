"use client";

import { useEffect, useMemo, useState } from "react";

interface ConnectionHints {
  saveData?: boolean;
  effectiveType?: string;
}

interface NavigatorWithHardwareHints extends Navigator {
  deviceMemory?: number;
  connection?: ConnectionHints;
}

export interface PerformanceProfile {
  reducedMotion: boolean;
  reducedTransparency: boolean;
  lowPower: boolean;
  motionScale: number;
  shaderScale: number;
}

export function usePerformanceProfile(): PerformanceProfile {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [reducedTransparency, setReducedTransparency] = useState(false);
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const transparencyQuery = window.matchMedia(
      "(prefers-reduced-transparency: reduce)",
    );
    const navigatorHints = navigator as NavigatorWithHardwareHints;

    const sync = (): void => {
      setReducedMotion(motionQuery.matches);
      setReducedTransparency(transparencyQuery.matches);
      setLowPower(
        Boolean(navigatorHints.connection?.saveData) ||
          Boolean(navigatorHints.deviceMemory && navigatorHints.deviceMemory <= 4) ||
          navigatorHints.connection?.effectiveType === "2g",
      );
    };

    sync();
    motionQuery.addEventListener("change", sync);
    transparencyQuery.addEventListener("change", sync);

    return () => {
      motionQuery.removeEventListener("change", sync);
      transparencyQuery.removeEventListener("change", sync);
    };
  }, []);

  return useMemo(
    () => ({
      reducedMotion,
      reducedTransparency,
      lowPower,
      motionScale: reducedMotion ? 0 : lowPower ? 0.52 : 1,
      shaderScale: reducedTransparency ? 0 : lowPower ? 0.45 : 1,
    }),
    [lowPower, reducedMotion, reducedTransparency],
  );
}
