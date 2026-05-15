"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useRef } from "react";
import { SystemGlyph } from "@/components/ui/system-glyph";
import { useControlCenterField } from "@/system/control-center/hooks/use-control-center-field";
import { ControlModuleShell } from "@/system/control-center/glass/control-module-shell";
import { ControlModuleRenderer } from "@/system/control-center/modules/control-module-renderer";
import { ControlCenterGlowPass } from "@/system/control-center/shaders/control-center-glow-pass";
import {
  controlCenterSpring,
} from "@/system/control-center/motion/control-center-motion";
import { controlCenterModules } from "@/system/control-center/utils/control-center-data";
import { useControlCenterStore } from "@/system/control-center/store/control-center-store";
import type { DeviceParadigm, NeuralOsPayload, PointerField } from "@/types/neural-os";

interface ControlCenterRuntimeProps {
  device: DeviceParadigm;
  payload: NeuralOsPayload;
  performance: {
    motionScale: number;
    reducedTransparency: boolean;
    shaderScale: number;
  };
  pointer: PointerField;
}

export function ControlCenterRuntime({
  device,
  payload,
  performance,
  pointer,
}: ControlCenterRuntimeProps) {
  const surfaceRef = useRef<HTMLElement | null>(null);
  const isOpen = useControlCenterStore((state) => state.isOpen);
  const openness = useControlCenterStore((state) => state.openness);
  const activeModuleId = useControlCenterStore((state) => state.activeModuleId);
  const toggles = useControlCenterStore((state) => state.toggles);
  const close = useControlCenterStore((state) => state.close);
  const focusModule = useControlCenterStore((state) => state.focusModule);
  const toggleControl = useControlCenterStore((state) => state.toggleControl);
  const blueprints = useMemo(() => controlCenterModules, []);
  const nodes = useControlCenterField({
    activeModuleId,
    blueprints,
    device,
    enabled: isOpen && performance.motionScale > 0,
    motionScale: performance.motionScale,
    openness,
    pointer,
    scopeRef: surfaceRef,
  });

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.section
          ref={surfaceRef}
          aria-label="Neural Control Center"
          className="control-center"
          data-device={device}
          data-reduced-transparency={performance.reducedTransparency}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={controlCenterSpring}
        >
          <ControlCenterGlowPass
            enabled={isOpen}
            openness={openness}
            pointer={pointer}
            shaderScale={performance.shaderScale}
          />
          <motion.button
            type="button"
            aria-label="Close Control Center"
            className="cc-dismiss"
            onClick={close}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={controlCenterSpring}
          >
            <SystemGlyph id="close" size={18} />
          </motion.button>
          <div className="cc-atmosphere" aria-hidden="true">
            <svg viewBox="0 0 1200 900" preserveAspectRatio="none">
              <path
                d="M-80 290 C 180 40, 370 640, 610 300 S 940 110, 1280 430"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
              <path
                d="M-80 680 C 160 500, 420 820, 660 560 S 940 460, 1280 660"
                fill="none"
                opacity="0.42"
                stroke="currentColor"
                strokeDasharray="10 20"
                strokeLinecap="round"
                strokeWidth="1.2"
              />
            </svg>
          </div>
          <motion.div
            className="cc-command-core"
            initial={{ scale: 0.82, y: device === "mobile" ? -80 : -24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.84, y: device === "mobile" ? -80 : -28 }}
            transition={controlCenterSpring}
          >
            <span className="cc-command-core__scan" />
            <strong>Control Center</strong>
            <span>{payload.operator.focusMode}</span>
          </motion.div>
          <div className="cc-module-field">
            {nodes.map((node) => {
              const blueprint = blueprints.find(
                (candidate) => candidate.id === node.id,
              );

              if (!blueprint) {
                return null;
              }

              return (
                <ControlModuleShell
                  key={node.id}
                  active={activeModuleId === node.id}
                  blueprint={blueprint}
                  node={node}
                  onFocus={focusModule}
                >
                  <ControlModuleRenderer
                    blueprint={blueprint}
                    metrics={payload.ambientMetrics}
                    overrideState={toggles}
                    onToggle={toggleControl}
                  />
                </ControlModuleShell>
              );
            })}
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}
