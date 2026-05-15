export const liquidSpring = {
  type: "spring",
  stiffness: 170,
  damping: 22,
  mass: 1.1,
} as const;

export const membraneSpring = {
  type: "spring",
  stiffness: 122,
  damping: 18,
  mass: 1.35,
} as const;

export const magneticSpring = {
  type: "spring",
  stiffness: 240,
  damping: 28,
  mass: 0.8,
} as const;
