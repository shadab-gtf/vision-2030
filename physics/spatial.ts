import type {
  AppModule,
  AppId,
  DeviceParadigm,
  PointerField,
  SpatialNode,
} from "@/types/neural-os";

interface ViewportSize {
  width: number;
  height: number;
}

interface IntegrationOptions {
  activeAppId: AppId | null;
  device: DeviceParadigm;
  pointer: PointerField;
  viewport: ViewportSize;
  motionScale: number;
}

export function createInitialNodes(
  apps: AppModule[],
  viewport: ViewportSize,
): SpatialNode[] {
  return apps.map((app) => ({
    id: app.id,
    x: viewport.width * app.spatial.x,
    y: viewport.height * app.spatial.y,
    scale: app.spatial.scale,
    velocity: { x: 0, y: 0, angular: 0 },
    intentWeight: app.spatial.intentWeight,
    zDepth: app.zDepth,
    interactionHeat: 0.18,
  }));
}

export function integrateSpatialNodes(
  nodes: SpatialNode[],
  apps: AppModule[],
  options: IntegrationOptions,
): SpatialNode[] {
  const activeCenter = {
    x: options.viewport.width * 0.5,
    y: options.viewport.height * (options.device === "mobile" ? 0.48 : 0.52),
  };
  const repelRadius = options.device === "mobile" ? 260 : 420;
  const pointerRadius = options.device === "desktop" ? 220 : 150;
  const damping = options.device === "mobile" ? 0.82 : 0.86;

  return nodes.map((node) => {
    const app = apps.find((candidate) => candidate.id === node.id);
    if (!app) {
      return node;
    }

    const deviceOffset = getDeviceOffset(options.device, app.id);
    const target = {
      x: options.viewport.width * app.spatial.x + deviceOffset.x,
      y: options.viewport.height * app.spatial.y + deviceOffset.y,
    };

    const activeRepel = options.activeAppId && options.activeAppId !== node.id
      ? radialRepel(node, activeCenter, repelRadius, 9.5)
      : { x: 0, y: 0 };
    const pointerPull = options.pointer.active
      ? radialAttract(node, options.pointer, pointerRadius, node.intentWeight * 4.8)
      : { x: 0, y: 0 };
    const spring = {
      x: (target.x - node.x) * 0.018,
      y: (target.y - node.y) * 0.018,
    };

    const nextVelocity = {
      x:
        (node.velocity.x + spring.x + activeRepel.x + pointerPull.x) *
        damping *
        options.motionScale,
      y:
        (node.velocity.y + spring.y + activeRepel.y + pointerPull.y) *
        damping *
        options.motionScale,
      angular:
        (node.velocity.angular + (pointerPull.x - pointerPull.y) * 0.0009) *
        0.84,
    };

    const pointerDistance = distance(node, options.pointer);
    const heatTarget = options.pointer.active
      ? clamp(1 - pointerDistance / pointerRadius, 0, 1)
      : 0;

    return {
      ...node,
      x: node.x + nextVelocity.x,
      y: node.y + nextVelocity.y,
      scale: app.spatial.scale + heatTarget * 0.18,
      velocity: nextVelocity,
      interactionHeat: lerp(node.interactionHeat, heatTarget, 0.08),
      zDepth: app.zDepth + heatTarget * 180,
    };
  });
}

function getDeviceOffset(device: DeviceParadigm, id: AppId): { x: number; y: number } {
  if (device === "mobile") {
    const offsets: Record<AppId, { x: number; y: number }> = {
      "neural-lens": { x: -16, y: -8 },
      pulse: { x: 18, y: -2 },
      messages: { x: -28, y: 20 },
      orbit: { x: 24, y: 24 },
      climate: { x: -4, y: 46 },
      studio: { x: 12, y: 54 },
    };
    return offsets[id];
  }

  if (device === "tablet") {
    return { x: 0, y: id === "studio" ? 24 : 0 };
  }

  return { x: 0, y: 0 };
}

function radialRepel(
  node: SpatialNode,
  center: { x: number; y: number },
  radius: number,
  force: number,
): { x: number; y: number } {
  const dx = node.x - center.x;
  const dy = node.y - center.y;
  const len = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
  const amount = clamp(1 - len / radius, 0, 1) * force;

  return {
    x: (dx / len) * amount,
    y: (dy / len) * amount,
  };
}

function radialAttract(
  node: SpatialNode,
  pointer: PointerField,
  radius: number,
  force: number,
): { x: number; y: number } {
  const dx = pointer.x - node.x;
  const dy = pointer.y - node.y;
  const len = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
  const amount = clamp(1 - len / radius, 0, 1) * force;

  return {
    x: (dx / len) * amount,
    y: (dy / len) * amount,
  };
}

function distance(
  node: SpatialNode,
  point: { x: number; y: number },
): number {
  const dx = point.x - node.x;
  const dy = point.y - node.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function lerp(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
