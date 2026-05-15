import type {
  ControlCenterViewport,
  ControlModuleBlueprint,
  ControlModuleNode,
} from "@/system/control-center/types";
import type { DeviceParadigm } from "@/types/neural-os";

const minimumViewport: ControlCenterViewport = {
  width: 390,
  height: 760,
};

export function createControlModuleNodes(
  blueprints: ControlModuleBlueprint[],
  device: DeviceParadigm,
  viewport: ControlCenterViewport,
): ControlModuleNode[] {
  const surface = normalizeViewport(viewport);

  return blueprints.map((blueprint) => {
    const initial = blueprint.initial[device];
    const width = surface.width * initial.width;
    const height = surface.height * initial.height;

    return {
      id: blueprint.id,
      x: surface.width * initial.x,
      y: surface.height * initial.y,
      width,
      height,
      scale: initial.scale,
      velocity: { x: 0, y: 0, angular: 0 },
      interactionHeat: 0.1,
      intentWeight: blueprint.intentWeight,
      zDepth: blueprint.zDepth,
    };
  });
}

export function getControlTarget(
  blueprint: ControlModuleBlueprint,
  device: DeviceParadigm,
  viewport: ControlCenterViewport,
): Pick<ControlModuleNode, "x" | "y" | "width" | "height" | "scale"> {
  const surface = normalizeViewport(viewport);
  const initial = blueprint.initial[device];

  return {
    x: surface.width * initial.x,
    y: surface.height * initial.y,
    width: surface.width * initial.width,
    height: surface.height * initial.height,
    scale: initial.scale,
  };
}

function normalizeViewport(viewport: ControlCenterViewport): ControlCenterViewport {
  return {
    width: Math.max(viewport.width, minimumViewport.width),
    height: Math.max(viewport.height, minimumViewport.height),
  };
}
