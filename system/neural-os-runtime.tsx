"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { AmbientSvgField } from "@/components/ui/ambient-svg-field";
import { SystemGlyph } from "@/components/ui/system-glyph";
import { useDeviceParadigm } from "@/hooks/use-device-paradigm";
import { usePerformanceProfile } from "@/hooks/use-performance-profile";
import { usePointerField } from "@/hooks/use-pointer-field";
import { useGsapReflection } from "@/motion/use-gsap-reflection";
import { useLenis } from "@/motion/use-lenis";
import {
  createInitialNodes,
  integrateSpatialNodes,
} from "@/physics/spatial";
import { useSpatialStore } from "@/store/spatial-store";
import { liquidSpring, membraneSpring } from "@/tokens/motion";
import { ControlCenterRuntime } from "@/system/control-center/control-center-runtime";
import { useControlCenterGesture } from "@/system/control-center/hooks/use-control-center-gesture";
import { useControlCenterStore } from "@/system/control-center/store/control-center-store";
import type {
  AppModule,
  DeviceParadigm,
  NeuralOsPayload,
  SpatialNode,
} from "@/types/neural-os";

interface NeuralOsRuntimeProps {
  payload: NeuralOsPayload;
}

interface RuntimeViewport {
  width: number;
  height: number;
}

const fallbackViewport: RuntimeViewport = {
  width: 1200,
  height: 820,
};

export function NeuralOsRuntime({ payload }: NeuralOsRuntimeProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const device = useDeviceParadigm();
  const profile = usePerformanceProfile();
  const pointer = usePointerField(rootRef);
  const isControlCenterOpen = useControlCenterStore((state) => state.isOpen);
  const openControlCenter = useControlCenterStore((state) => state.open);
  const closeControlCenter = useControlCenterStore((state) => state.close);
  const activeAppId = useSpatialStore((state) => state.activeAppId);
  const islandState = useSpatialStore((state) => state.islandState);
  const openApp = useSpatialStore((state) => state.openApp);
  const closeApp = useSpatialStore((state) => state.closeApp);
  const expandIsland = useSpatialStore((state) => state.expandIsland);
  const setDevice = useSpatialStore((state) => state.setDevice);
  const [viewport, setViewport] = useState<RuntimeViewport>(() =>
    getRuntimeViewport(),
  );
  const [nodes, setNodes] = useState<SpatialNode[]>(() =>
    createInitialNodes(payload.apps, fallbackViewport),
  );

  useLenis(device !== "mobile" && profile.motionScale > 0);
  useGsapReflection(rootRef, profile.motionScale > 0);
  useControlCenterGesture({
    close: closeControlCenter,
    device,
    isOpen: isControlCenterOpen,
    open: openControlCenter,
    scopeRef: rootRef,
  });

  useEffect(() => {
    setDevice(device);
  }, [device, setDevice]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      setViewport({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (profile.motionScale <= 0) {
      return;
    }

    let frame = 0;
    const tick = (): void => {
      setNodes((currentNodes) =>
        integrateSpatialNodes(currentNodes, payload.apps, {
          activeAppId,
          device,
          motionScale: isControlCenterOpen ? profile.motionScale * 0.36 : profile.motionScale,
          pointer,
          viewport,
        }),
      );
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [
    activeAppId,
    device,
    isControlCenterOpen,
    payload.apps,
    pointer,
    profile.motionScale,
    viewport,
  ]);

  const activeApp = useMemo(
    () => payload.apps.find((app) => app.id === activeAppId) ?? null,
    [activeAppId, payload.apps],
  );

  return (
    <main
      ref={rootRef}
      className="neural-os"
      data-control-center-open={isControlCenterOpen}
      data-device={device}
      data-reduced-motion={profile.reducedMotion}
    >
      <HardwareChassis device={device} />
      <AmbientSvgField metrics={payload.ambientMetrics} />
      <div className="neural-os__void" aria-hidden="true" />
      <div className="reflection-sweep" aria-hidden="true" />
      <DynamicIsland
        device={device}
        islandState={islandState}
        onPrimaryAction={() => openControlCenter("dynamic-island", pointer.speed)}
        onSecondaryAction={expandIsland}
        payload={payload}
      />
      <motion.section
        aria-label="Spatial application field"
        className="spatial-field"
        animate={{
          scale: isControlCenterOpen ? 0.9 : activeApp ? 0.94 : 1,
          filter: isControlCenterOpen
            ? "blur(12px) saturate(58%) brightness(0.72)"
            : activeApp
              ? "blur(4px) saturate(82%) brightness(0.86)"
              : "blur(0px) saturate(100%) brightness(1)",
        }}
        transition={membraneSpring}
      >
        {nodes.map((node) => {
          const app = payload.apps.find((candidate) => candidate.id === node.id);

          if (!app) {
            return null;
          }

          return (
            <AppNode
              key={node.id}
              app={app}
              node={node}
              onOpen={() => openApp(app.id)}
            />
          );
        })}
      </motion.section>
      <DesktopDock
        apps={payload.apps}
        compressed={isControlCenterOpen}
        device={device}
        onOpen={(app) => openApp(app.id)}
      />
      <ActiveApplication app={activeApp} device={device} onClose={closeApp} />
      <ControlCenterHandle
        device={device}
        isOpen={isControlCenterOpen}
        onOpen={() => openControlCenter(device === "desktop" ? "desktop-command" : "floating-command", 0)}
      />
      <ControlCenterRuntime
        device={device}
        payload={payload}
        performance={{
          motionScale: profile.motionScale,
          reducedTransparency: profile.reducedTransparency,
          shaderScale: profile.shaderScale,
        }}
        pointer={pointer}
      />
    </main>
  );
}

interface DynamicIslandProps {
  device: DeviceParadigm;
  islandState: string;
  onPrimaryAction: () => void;
  onSecondaryAction: () => void;
  payload: NeuralOsPayload;
}

function DynamicIsland({
  device,
  islandState,
  onPrimaryAction,
  onSecondaryAction,
  payload,
}: DynamicIslandProps) {
  const compact = islandState === "compact";

  return (
    <motion.header
      className="dynamic-island"
      data-device={device}
      layout
      animate={{
        width: compact ? (device === "mobile" ? 138 : 172) : device === "desktop" ? 420 : 340,
        height: compact ? 42 : 86,
      }}
      transition={liquidSpring}
    >
      <button
        type="button"
        className="dynamic-island__brain"
        aria-label="Open Control Center"
        onClick={onPrimaryAction}
      >
        <SystemGlyph id="brain" color="#7df9ff" size={22} />
      </button>
      <button
        type="button"
        className="dynamic-island__status"
        aria-label="Expand Dynamic Island"
        onClick={onSecondaryAction}
      >
        <span>{compact ? "Neural OS" : payload.operator.focusMode}</span>
        <strong>{compact ? "live" : payload.liveActivities[0]?.value}</strong>
      </button>
      {!compact ? (
        <div className="dynamic-island__activities">
          {payload.liveActivities.map((activity) => (
            <span key={activity.id} data-tone={activity.tone}>
              {activity.title}
            </span>
          ))}
        </div>
      ) : null}
    </motion.header>
  );
}

interface AppNodeProps {
  app: AppModule;
  node: SpatialNode;
  onOpen: () => void;
}

function AppNode({ app, node, onOpen }: AppNodeProps) {
  return (
    <motion.button
      type="button"
      aria-label={`Open ${app.title}`}
      className="app-node"
      onClick={onOpen}
      animate={{
        scale: node.scale,
        rotate: node.velocity.angular * 8,
      }}
      whileHover={{ scale: node.scale + 0.08 }}
      whileTap={{ scale: node.scale * 0.92 }}
      transition={liquidSpring}
      style={
        {
          x: node.x,
          y: node.y,
          "--app-accent": app.accent,
          "--app-depth": `${node.zDepth}px`,
          "--app-heat": node.interactionHeat,
        } as React.CSSProperties
      }
    >
      <span className="app-node__halo" />
      <SystemGlyph id={app.id} color={app.accent} size={30} />
      <span>{app.shortTitle}</span>
      <small>{app.signal}</small>
    </motion.button>
  );
}

interface ActiveApplicationProps {
  app: AppModule | null;
  device: DeviceParadigm;
  onClose: () => void;
}

function ActiveApplication({ app, device, onClose }: ActiveApplicationProps) {
  if (!app) {
    return null;
  }

  return (
    <motion.section
      aria-label={`${app.title} active application`}
      className="active-app"
      data-device={device}
      initial={{ opacity: 0, scale: 0.78, y: 60 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.82, y: 40 }}
      transition={liquidSpring}
      style={{ "--app-accent": app.accent } as React.CSSProperties}
    >
      <div className="active-app__chrome">
        <button type="button" aria-label="Close app" onClick={onClose}>
          <SystemGlyph id="close" size={16} />
        </button>
        <span>{app.title}</span>
        <SystemGlyph id={app.id} color={app.accent} size={20} />
      </div>
      <div className="active-app__body">
        <strong>{app.role}</strong>
        <p>{app.signal}</p>
        <div className="active-app__telemetry">
          <span>load {app.telemetry.load}%</span>
          <span>focus {app.telemetry.focus}%</span>
          <span>{app.telemetry.latency} ms</span>
        </div>
        <svg viewBox="0 0 520 220" aria-hidden="true">
          <path
            d="M16 154 C 90 34, 160 196, 232 92 S 388 30, 504 122"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path
            d="M42 180 C 116 92, 190 210, 270 132 S 418 86, 488 168"
            fill="none"
            opacity="0.45"
            stroke="currentColor"
            strokeDasharray="7 12"
            strokeLinecap="round"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </motion.section>
  );
}

interface DesktopDockProps {
  apps: AppModule[];
  compressed: boolean;
  device: DeviceParadigm;
  onOpen: (app: AppModule) => void;
}

function DesktopDock({ apps, compressed, device, onOpen }: DesktopDockProps) {
  return (
    <motion.nav
      aria-label="Application dock"
      className="os-dock"
      data-device={device}
      animate={{
        scale: compressed ? 0.82 : 1,
        y: compressed ? 18 : 0,
        opacity: compressed ? 0.58 : 1,
      }}
      transition={liquidSpring}
    >
      {apps.map((app) => (
        <button
          key={app.id}
          type="button"
          aria-label={`Open ${app.title}`}
          onClick={() => onOpen(app)}
          style={{ "--app-accent": app.accent } as React.CSSProperties}
        >
          <SystemGlyph id={app.id} color={app.accent} size={23} />
        </button>
      ))}
    </motion.nav>
  );
}

interface ControlCenterHandleProps {
  device: DeviceParadigm;
  isOpen: boolean;
  onOpen: () => void;
}

function ControlCenterHandle({
  device,
  isOpen,
  onOpen,
}: ControlCenterHandleProps) {
  if (isOpen) {
    return null;
  }

  return (
    <button
      type="button"
      className="control-center-handle"
      data-device={device}
      aria-label="Open Control Center"
      onClick={onOpen}
    >
      <SystemGlyph id="bolt" size={18} />
      <span>Command</span>
    </button>
  );
}

function HardwareChassis({ device }: { device: DeviceParadigm }) {
  return (
    <div className="hardware-chassis" data-device={device} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

function getRuntimeViewport(): RuntimeViewport {
  if (typeof window === "undefined") {
    return fallbackViewport;
  }

  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}
