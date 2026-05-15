"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SystemGlyph } from "@/components/ui/system-glyph";
import type { ControlModuleId } from "@/system/control-center/types";

interface NeuralSliderProps {
  id: Extract<ControlModuleId, "brightness" | "volume">;
  label: string;
  valueLabel: string;
  initialValue: number;
}

export function NeuralSlider({
  id,
  initialValue,
  label,
  valueLabel,
}: NeuralSliderProps) {
  const [value, setValue] = useState(initialValue);
  const normalized = value / 100;

  return (
    <div className={`cc-slider cc-slider--${id}`}>
      <header className="cc-module-header">
        <span>{label}</span>
        <strong>{valueLabel}</strong>
      </header>
      <div className="cc-slider__well">
        <motion.div
          className="cc-slider__liquid"
          animate={{ scaleY: normalized, opacity: 0.68 + normalized * 0.3 }}
          transition={{ type: "spring", stiffness: 180, damping: 24, mass: 1 }}
          style={{ transformOrigin: "bottom" }}
        />
        <div className="cc-slider__glow" style={{ opacity: normalized }} />
        <input
          aria-label={`${label} level`}
          className="cc-slider__input"
          max="100"
          min="0"
          onChange={(event) => setValue(Number(event.currentTarget.value))}
          type="range"
          value={value}
        />
        <SystemGlyph id={id === "brightness" ? "bolt" : "wave"} size={26} />
      </div>
      <span className="cc-slider__readout">{Math.round(value)}%</span>
    </div>
  );
}
