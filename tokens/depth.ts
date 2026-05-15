export const depth = {
  backgroundVoid: -400,
  atmosphericCanvas: -200,
  ambientParticles: -100,
  baseSurface: 0,
  floatingLayer: 100,
  elevatedGlass: 200,
  focusSurface: 400,
  activeApplication: 800,
  neuralForeground: 1200,
  immersiveOverlay: 2000,
} as const;

export type DepthMarker = keyof typeof depth;

export function depthToTranslate(depthValue: number): string {
  return `translateZ(${depthValue}px)`;
}
