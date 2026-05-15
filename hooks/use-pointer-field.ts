"use client";

import { RefObject, useEffect, useRef, useState } from "react";
import type { PointerField } from "@/types/neural-os";

const idlePointer: PointerField = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  speed: 0,
  active: false,
};

export function usePointerField<TElement extends HTMLElement>(
  scopeRef: RefObject<TElement | null>,
): PointerField {
  const [pointer, setPointer] = useState<PointerField>(idlePointer);
  const previous = useRef({ x: 0, y: 0, time: 0 });

  useEffect(() => {
    const target = scopeRef.current;
    if (!target) {
      return;
    }

    const onPointerMove = (event: PointerEvent): void => {
      const bounds = target.getBoundingClientRect();
      const now = performance.now();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const dt = Math.max(now - previous.current.time, 16);
      const vx = ((x - previous.current.x) / dt) * 16;
      const vy = ((y - previous.current.y) / dt) * 16;

      previous.current = { x, y, time: now };
      setPointer({
        x,
        y,
        vx,
        vy,
        speed: Math.sqrt(vx * vx + vy * vy),
        active: true,
      });
    };

    const onPointerLeave = (): void => {
      setPointer((current) => ({ ...current, active: false, speed: 0 }));
    };

    target.addEventListener("pointermove", onPointerMove, { passive: true });
    target.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      target.removeEventListener("pointermove", onPointerMove);
      target.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [scopeRef]);

  return pointer;
}
