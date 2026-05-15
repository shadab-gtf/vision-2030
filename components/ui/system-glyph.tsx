import type { AppId } from "@/types/neural-os";

interface SystemGlyphProps {
  id: AppId | "brain" | "close" | "minimize" | "wave" | "bolt";
  color?: string;
  size?: number;
  title?: string;
}

export function SystemGlyph({
  id,
  color = "currentColor",
  size = 24,
  title,
}: SystemGlyphProps) {
  return (
    <svg
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className="system-glyph"
      fill="none"
      height={size}
      role={title ? "img" : undefined}
      viewBox="0 0 24 24"
      width={size}
    >
      <path
        d={glyphPaths[id]}
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.65"
      />
      <path
        d={glowPaths[id] ?? glyphPaths[id]}
        opacity="0.28"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
    </svg>
  );
}

const glyphPaths: Record<SystemGlyphProps["id"], string> = {
  brain:
    "M8.4 5.1C6.1 5.4 4.5 7.2 4.5 9.4c0 .7.2 1.4.5 2a4.7 4.7 0 0 0 3.5 7.9c.8 1 2 1.6 3.5 1.6s2.7-.6 3.5-1.6a4.7 4.7 0 0 0 3.5-7.9c.3-.6.5-1.3.5-2 0-2.2-1.6-4-3.9-4.3A4.2 4.2 0 0 0 12 3.2a4.2 4.2 0 0 0-3.6 1.9ZM12 4v16M8.2 8.2c1.4.2 2.6.9 3.8 2.2m3.8-2.2c-1.4.2-2.6.9-3.8 2.2M7.7 14c1.6.1 3.1.8 4.3 2.1m4.3-2.1c-1.6.1-3.1.8-4.3 2.1",
  close: "M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6",
  minimize: "M6 12h12",
  wave:
    "M3 12c2.2-4.4 4.6-4.4 7.2 0s5 4.4 7.8 0c.9-1.4 1.7-2.1 3-2.1M3 16c2.2-2 4.7-2 7.3 0 2.7 2 5.2 2 7.7 0",
  bolt: "M13.2 2.8 5.7 13h5.5l-1.1 8.2 8.2-11h-5.7l.6-7.4Z",
  "neural-lens":
    "M5 12a7 7 0 1 0 14 0A7 7 0 0 0 5 12Zm3.4 0a3.6 3.6 0 1 0 7.2 0 3.6 3.6 0 0 0-7.2 0Zm3.6-8v2M12 18v2M4 12h2M18 12h2",
  pulse:
    "M4 13h3l2-6 4 11 2.2-6H20M6 5.5c3.9-2 8.1-2 12 0M6 18.5c3.9 2 8.1 2 12 0",
  messages:
    "M5 6.5h14v8.8H9.4L5 18.8V6.5Zm3.2 3.2h7.6M8.2 12.3h4.8",
  orbit:
    "M12 13.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Zm8.5-1.6c0 2-3.8 3.6-8.5 3.6S3.5 14 3.5 12 7.3 8.4 12 8.4s8.5 1.6 8.5 3.6Zm-4.3-7.4c1.7 1 1.2 5-1.1 9.1-2.4 4-5.8 6.4-7.5 5.4s-1.2-5 1.1-9.1c2.4-4 5.8-6.4 7.5-5.4Z",
  climate:
    "M12 3v4M12 17v4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8M3 12h4m10 0h4M5.6 18.4l2.8-2.8m7.2-7.2 2.8-2.8M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z",
  studio:
    "M4.5 7.2 12 3l7.5 4.2v8.6L12 20l-7.5-4.2V7.2Zm7.5 3.9 7.1-3.9M12 11.1 4.9 7.2M12 11.1V20",
};

const glowPaths: Partial<Record<SystemGlyphProps["id"], string>> = {
  brain: "M8.2 8.2c1.4.2 2.6.9 3.8 2.2m3.8-2.2c-1.4.2-2.6.9-3.8 2.2M7.7 14c1.6.1 3.1.8 4.3 2.1m4.3-2.1c-1.6.1-3.1.8-4.3 2.1",
  wave: "M3 12c2.2-4.4 4.6-4.4 7.2 0s5 4.4 7.8 0c.9-1.4 1.7-2.1 3-2.1",
};
