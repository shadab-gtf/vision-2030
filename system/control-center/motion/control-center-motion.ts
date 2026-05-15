export const controlCenterSpring = {
  type: "spring",
  stiffness: 180,
  damping: 24,
  mass: 1,
} as const;

export const moduleDragSpring = {
  type: "spring",
  stiffness: 240,
  damping: 26,
  mass: 0.92,
} as const;

export const orbBreathTransition = {
  duration: 4.8,
  repeat: Infinity,
  repeatType: "mirror",
  ease: "easeInOut",
} as const;
