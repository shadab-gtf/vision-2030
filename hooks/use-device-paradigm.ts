"use client";

import { useEffect, useState } from "react";
import type { DeviceParadigm } from "@/types/neural-os";

function classifyViewport(width: number): DeviceParadigm {
  if (width < 700) {
    return "mobile";
  }

  if (width < 1100) {
    return "tablet";
  }

  return "desktop";
}

export function useDeviceParadigm(): DeviceParadigm {
  const [device, setDevice] = useState<DeviceParadigm>("desktop");

  useEffect(() => {
    const sync = (): void => {
      setDevice(classifyViewport(window.innerWidth));
    };

    sync();
    window.addEventListener("resize", sync, { passive: true });

    return () => {
      window.removeEventListener("resize", sync);
    };
  }, []);

  return device;
}
