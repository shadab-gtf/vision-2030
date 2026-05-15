"use client";

import { motion } from "framer-motion";
import { SystemGlyph } from "@/components/ui/system-glyph";

export function MediaRuntime() {
  return (
    <div className="cc-media">
      <header className="cc-module-header">
        <span>Pulse Runtime</span>
        <strong>Spatial audio</strong>
      </header>
      <div className="cc-media__orb" aria-hidden="true">
        <motion.span
          animate={{ scale: [0.82, 1.08, 0.9], opacity: [0.42, 0.9, 0.52] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <SystemGlyph id="pulse" size={32} />
      </div>
      <svg className="cc-waveform" viewBox="0 0 260 80" aria-hidden="true">
        {Array.from({ length: 36 }, (_, index) => {
          const x = 10 + index * 6.8;
          const height = 18 + Math.sin(index * 0.72) * 14 + (index % 5) * 3;

          return (
            <motion.rect
              key={index}
              animate={{ height: [height * 0.5, height, height * 0.65] }}
              transition={{
                duration: 1.4 + (index % 7) * 0.08,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              fill="currentColor"
              height={height}
              rx="2"
              width="3"
              x={x}
              y={40 - height * 0.5}
            />
          );
        })}
      </svg>
      <div className="cc-media__meta">
        <span>Glass Memory</span>
        <strong>Ambient Mix 2030</strong>
      </div>
    </div>
  );
}
