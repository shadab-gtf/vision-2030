import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { glassTokens, type GlassTone } from "@/tokens/glass";
import { depthToTranslate } from "@/tokens/depth";
import { cn } from "@/utils/cn";

interface GlassSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  depthValue?: number;
  interactive?: boolean;
  tone?: GlassTone;
}

export function GlassSurface({
  children,
  className,
  depthValue = 0,
  interactive = false,
  tone = "base",
  style,
  ...props
}: GlassSurfaceProps) {
  const depthStyle = {
    "--surface-depth": depthToTranslate(depthValue),
    ...style,
  } as CSSProperties;

  return (
    <div
      className={cn(
        glassTokens[tone],
        interactive && "glass-surface--interactive",
        className,
      )}
      style={depthStyle}
      {...props}
    >
      {children}
    </div>
  );
}
