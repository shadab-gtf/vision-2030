"use client";

import { motion } from "framer-motion";
import { SystemGlyph } from "@/components/ui/system-glyph";
import { orbBreathTransition } from "@/system/control-center/motion/control-center-motion";

export function AssistantOrb() {
  return (
    <div className="cc-assistant">
      <motion.div
        aria-hidden="true"
        className="cc-assistant__halo"
        animate={{ scale: [0.88, 1.08], opacity: [0.35, 0.74] }}
        transition={orbBreathTransition}
      />
      <motion.div
        className="cc-assistant__orb"
        animate={{ y: [-3, 5], rotate: [-1.5, 1.5] }}
        transition={orbBreathTransition}
      >
        <SystemGlyph id="brain" size={38} />
      </motion.div>
      <header className="cc-module-header">
        <span>Oracle</span>
        <strong>Ready before ask</strong>
      </header>
      <p>Focus path predicted. Two controls are warm and one app is holding depth.</p>
    </div>
  );
}
