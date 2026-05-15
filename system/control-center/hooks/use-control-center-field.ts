"use client";

import { RefObject, useEffect, useState } from "react";
import { createControlModuleNodes } from "@/system/control-center/layout/control-center-layout-engine";
import { integrateControlModules } from "@/system/control-center/physics/control-center-physics";
import type {
  ControlCenterViewport,
  ControlModuleBlueprint,
  ControlModuleId,
  ControlModuleNode,
} from "@/system/control-center/types";
import type { DeviceParadigm, PointerField } from "@/types/neural-os";

interface ControlCenterFieldInput {
  activeModuleId: ControlModuleId | null;
  blueprints: ControlModuleBlueprint[];
  device: DeviceParadigm;
  enabled: boolean;
  motionScale: number;
  openness: number;
  pointer: PointerField;
  scopeRef: RefObject<HTMLElement | null>;
}

const fallbackViewport: ControlCenterViewport = {
  width: 390,
  height: 760,
};

export function useControlCenterField({
  activeModuleId,
  blueprints,
  device,
  enabled,
  motionScale,
  openness,
  pointer,
  scopeRef,
}: ControlCenterFieldInput): ControlModuleNode[] {
  const [viewport, setViewport] = useState<ControlCenterViewport>(() =>
    getInitialViewport(),
  );
  const [nodes, setNodes] = useState<ControlModuleNode[]>(() =>
    createControlModuleNodes(blueprints, device, fallbackViewport),
  );

  useEffect(() => {
    const element = scopeRef.current;
    let frame = 0;

    const syncViewport = (): void => {
      const bounds = element?.getBoundingClientRect();
      setViewport({
        width: bounds?.width ?? window.innerWidth,
        height: bounds?.height ?? window.innerHeight,
      });
    };

    frame = requestAnimationFrame(syncViewport);
    window.addEventListener("resize", syncViewport, { passive: true });

    const resizeObserver = element
      ? new ResizeObserver(([entry]) => {
          setViewport({
            width: entry.contentRect.width,
            height: entry.contentRect.height,
          });
        })
      : null;

    if (element) {
      resizeObserver?.observe(element);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", syncViewport);
      resizeObserver?.disconnect();
    };
  }, [scopeRef]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let frame = 0;

    const tick = (): void => {
      setNodes((currentNodes) =>
        integrateControlModules(currentNodes, {
          activeModuleId,
          blueprints,
          device,
          motionScale,
          openness,
          pointer,
          viewport,
        }),
      );
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [
    activeModuleId,
    blueprints,
    device,
    enabled,
    motionScale,
    openness,
    pointer,
    viewport,
  ]);

  return nodes;
}

function getInitialViewport(): ControlCenterViewport {
  if (typeof window === "undefined") {
    return fallbackViewport;
  }

  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}
