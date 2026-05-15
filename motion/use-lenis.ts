"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function useLenis(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.72,
    });
    let frame = 0;

    const raf = (time: number): void => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [enabled]);
}
