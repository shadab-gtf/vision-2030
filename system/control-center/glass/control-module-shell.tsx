"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion, type MotionStyle } from "framer-motion";
import { controlCenterSpring } from "@/system/control-center/motion/control-center-motion";
import type {
  ControlModuleBlueprint,
  ControlModuleId,
  ControlModuleNode,
} from "@/system/control-center/types";
import { cn } from "@/utils/cn";

interface ControlModuleShellProps {
  active: boolean;
  blueprint: ControlModuleBlueprint;
  children: ReactNode;
  node: ControlModuleNode;
  onFocus: (moduleId: ControlModuleId | null) => void;
}

export function ControlModuleShell({
  active,
  blueprint,
  children,
  node,
  onFocus,
}: ControlModuleShellProps) {
  const shellStyle = {
    x: node.x,
    y: node.y,
    width: node.width,
    height: node.height,
    "--cc-accent": blueprint.accent,
    "--cc-heat": node.interactionHeat,
    "--cc-depth": `${node.zDepth}px`,
  } as MotionStyle & CSSProperties;

  return (
    <motion.section
      aria-label={`${blueprint.title} control module`}
      className={cn(
        "cc-module",
        `cc-module--${blueprint.tone}`,
        active && "cc-module--active",
      )}
      drag
      dragElastic={0.28}
      dragMomentum
      initial={{ opacity: 0, scale: 0.82, y: node.y - 26 }}
      animate={{
        opacity: 1,
        scale: node.scale,
        rotateX: node.velocity.y * -0.12,
        rotateY: node.velocity.x * 0.12,
      }}
      exit={{ opacity: 0, scale: 0.78, y: node.y - 34 }}
      transition={controlCenterSpring}
      onFocus={() => onFocus(blueprint.id)}
      onBlur={() => onFocus(null)}
      onPointerEnter={() => onFocus(blueprint.id)}
      onPointerLeave={() => onFocus(null)}
      style={shellStyle}
      tabIndex={0}
    >
      <div className="cc-module__refraction" />
      <div className="cc-module__edge" />
      <div className="cc-module__content">{children}</div>
    </motion.section>
  );
}
