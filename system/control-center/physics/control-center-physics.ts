import { getControlTarget } from "@/system/control-center/layout/control-center-layout-engine";
import type {
  ControlPhysicsInput,
  ControlModuleNode,
} from "@/system/control-center/types";

export function integrateControlModules(
  nodes: ControlModuleNode[],
  input: ControlPhysicsInput,
): ControlModuleNode[] {
  const damping = input.device === "mobile" ? 0.78 : 0.84;
  const pointerRadius = input.device === "desktop" ? 280 : 180;
  const collisionPadding = input.device === "mobile" ? 16 : 28;

  const integrated = nodes.map((node) => {
    const blueprint = input.blueprints.find((candidate) => candidate.id === node.id);

    if (!blueprint) {
      return node;
    }

    const target = getControlTarget(blueprint, input.device, input.viewport);
    const pointerForce = input.pointer.active
      ? attractToPointer(node, input.pointer, pointerRadius, node.intentWeight * 5.2)
      : { x: 0, y: 0 };

    const heatTarget = input.pointer.active
      ? clamp(1 - distanceToPointer(node, input.pointer) / pointerRadius, 0, 1)
      : 0;

    const focusLift = input.activeModuleId === node.id ? 1 : 0;
    const spring = {
      x: (target.x - node.x) * 0.024,
      y: (target.y - node.y) * 0.024,
    };

    const velocity = {
      x:
        (node.velocity.x + spring.x + pointerForce.x) *
        damping *
        input.motionScale,
      y:
        (node.velocity.y + spring.y + pointerForce.y) *
        damping *
        input.motionScale,
      angular:
        (node.velocity.angular + (pointerForce.x - pointerForce.y) * 0.0012) *
        0.8,
    };

    return {
      ...node,
      x: node.x + velocity.x,
      y: node.y + velocity.y,
      width: lerp(node.width, target.width * (1 + focusLift * 0.04), 0.06),
      height: lerp(node.height, target.height * (1 + focusLift * 0.04), 0.06),
      scale: lerp(node.scale, target.scale + heatTarget * 0.08 + focusLift * 0.08, 0.08),
      velocity,
      interactionHeat: lerp(node.interactionHeat, heatTarget + focusLift * 0.4, 0.08),
      zDepth: blueprint.zDepth + heatTarget * 220 + focusLift * 320,
    };
  });

  return resolveCollisions(integrated, collisionPadding, input.motionScale);
}

function resolveCollisions(
  nodes: ControlModuleNode[],
  padding: number,
  motionScale: number,
): ControlModuleNode[] {
  const next = nodes.map((node) => ({ ...node }));

  for (let pass = 0; pass < 2; pass += 1) {
    for (let index = 0; index < next.length; index += 1) {
      for (let otherIndex = index + 1; otherIndex < next.length; otherIndex += 1) {
        const first = next[index];
        const second = next[otherIndex];
        const overlap = getOverlap(first, second, padding);

        if (!overlap.colliding) {
          continue;
        }

        const shiftX = overlap.x * 0.5 * motionScale;
        const shiftY = overlap.y * 0.5 * motionScale;

        first.x -= shiftX;
        first.y -= shiftY;
        second.x += shiftX;
        second.y += shiftY;
      }
    }
  }

  return next;
}

function getOverlap(
  first: ControlModuleNode,
  second: ControlModuleNode,
  padding: number,
): { colliding: boolean; x: number; y: number } {
  const firstCenter = {
    x: first.x + first.width * 0.5,
    y: first.y + first.height * 0.5,
  };
  const secondCenter = {
    x: second.x + second.width * 0.5,
    y: second.y + second.height * 0.5,
  };
  const dx = secondCenter.x - firstCenter.x;
  const dy = secondCenter.y - firstCenter.y;
  const minX = (first.width + second.width) * 0.5 + padding;
  const minY = (first.height + second.height) * 0.5 + padding;
  const overlapX = minX - Math.abs(dx);
  const overlapY = minY - Math.abs(dy);

  if (overlapX <= 0 || overlapY <= 0) {
    return { colliding: false, x: 0, y: 0 };
  }

  if (overlapX < overlapY) {
    return {
      colliding: true,
      x: Math.sign(dx || 1) * overlapX,
      y: 0,
    };
  }

  return {
    colliding: true,
    x: 0,
    y: Math.sign(dy || 1) * overlapY,
  };
}

function attractToPointer(
  node: ControlModuleNode,
  pointer: { x: number; y: number },
  radius: number,
  force: number,
): { x: number; y: number } {
  const center = {
    x: node.x + node.width * 0.5,
    y: node.y + node.height * 0.5,
  };
  const dx = pointer.x - center.x;
  const dy = pointer.y - center.y;
  const len = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
  const amount = clamp(1 - len / radius, 0, 1) * force;

  return {
    x: (dx / len) * amount,
    y: (dy / len) * amount,
  };
}

function distanceToPointer(
  node: ControlModuleNode,
  pointer: { x: number; y: number },
): number {
  const center = {
    x: node.x + node.width * 0.5,
    y: node.y + node.height * 0.5,
  };
  const dx = pointer.x - center.x;
  const dy = pointer.y - center.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function lerp(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
