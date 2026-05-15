"use client";

import { RefObject, useEffect, useRef } from "react";
import type {
  ControlCenterOpenSource,
} from "@/system/control-center/types";
import type { DeviceParadigm } from "@/types/neural-os";

interface GesturePoint {
  x: number;
  y: number;
  time: number;
}

interface UseControlCenterGestureInput {
  close: () => void;
  device: DeviceParadigm;
  isOpen: boolean;
  open: (source: ControlCenterOpenSource, velocity?: number) => void;
  scopeRef: RefObject<HTMLElement | null>;
}

export function useControlCenterGesture({
  close,
  device,
  isOpen,
  open,
  scopeRef,
}: UseControlCenterGestureInput): void {
  const startRef = useRef<GesturePoint | null>(null);

  useEffect(() => {
    const element = scopeRef.current;
    if (!element) {
      return;
    }

    const beginGesture = (event: PointerEvent): void => {
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const rightEdge = bounds.width - x;
      const topEdge = y;

      const canBegin =
        (device === "mobile" && rightEdge < 96 && topEdge < 110) ||
        (device === "tablet" && rightEdge < 82 && y > bounds.height * 0.16) ||
        (device === "desktop" && rightEdge < 140 && topEdge < 92);

      startRef.current = canBegin
        ? {
            x,
            y,
            time: performance.now(),
          }
        : null;
    };

    const moveGesture = (event: PointerEvent): void => {
      const start = startRef.current;
      if (!start || isOpen) {
        return;
      }

      const bounds = element.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const dy = y - start.y;
      const dx = Math.abs(x - start.x);
      const elapsed = Math.max(performance.now() - start.time, 16);
      const velocity = (dy / elapsed) * 16;

      if (dy > 54 && dx < 130) {
        open(
          device === "mobile"
            ? "edge-gesture"
            : device === "tablet"
              ? "floating-command"
              : "desktop-command",
          velocity,
        );
        startRef.current = null;
      }
    };

    const endGesture = (event: PointerEvent): void => {
      const start = startRef.current;
      if (!start) {
        return;
      }

      const y = event.clientY - element.getBoundingClientRect().top;
      const dy = y - start.y;
      const elapsed = Math.max(performance.now() - start.time, 16);
      const velocity = (dy / elapsed) * 16;

      if (!isOpen && velocity > 8) {
        open("edge-gesture", velocity);
      }

      startRef.current = null;
    };

    const onKeyDown = (event: KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (isOpen) {
          close();
        } else {
          open("desktop-command", 0);
        }
      }
    };

    element.addEventListener("pointerdown", beginGesture, { passive: true });
    element.addEventListener("pointermove", moveGesture, { passive: true });
    element.addEventListener("pointerup", endGesture, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      element.removeEventListener("pointerdown", beginGesture);
      element.removeEventListener("pointermove", moveGesture);
      element.removeEventListener("pointerup", endGesture);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close, device, isOpen, open, scopeRef]);
}
