"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import * as THREE from "three";

import { ObservatoryWorld } from "./ObservatoryWorld";
import type { ObservatoryQuality, ObservatoryScene } from "./types";

const MAX_DPR: Record<ObservatoryQuality, number> = {
  low: 1.1,
  balanced: 1.4,
  high: 1.75,
};

export interface ObservatoryCanvasProps {
  quality?: ObservatoryQuality;
  paused?: boolean;
  sceneSelector?: string;
  defaultScene?: ObservatoryScene;
  className?: string;
  onReady?: () => void;
  onContextLost?: (event: Event) => void;
  onContextRestored?: () => void;
  onSceneChange?: (scene: ObservatoryScene) => void;
}

interface WebGLLifecycleProps {
  onContextLost?: (event: Event) => void;
  onContextRestored?: () => void;
}

function WebGLLifecycle({
  onContextLost,
  onContextRestored,
}: WebGLLifecycleProps) {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const canvas = gl.domElement;
    const handleLost = (event: Event): void => {
      // Opt in to browser context restoration, then let the gate cover the
      // interrupted canvas with its lightweight fallback.
      event.preventDefault();
      onContextLost?.(event);
    };
    const handleRestored = (): void => {
      onContextRestored?.();
    };

    canvas.addEventListener("webglcontextlost", handleLost, false);
    canvas.addEventListener("webglcontextrestored", handleRestored, false);

    return () => {
      canvas.removeEventListener("webglcontextlost", handleLost, false);
      canvas.removeEventListener("webglcontextrestored", handleRestored, false);
    };
  }, [gl, onContextLost, onContextRestored]);

  return null;
}

/** A transparent, decorative canvas intended to fill its positioned parent. */
export function ObservatoryCanvas({
  quality = "balanced",
  paused = false,
  sceneSelector,
  defaultScene,
  className,
  onReady,
  onContextLost,
  onContextRestored,
  onSceneChange,
}: ObservatoryCanvasProps) {
  return (
    <Canvas
      aria-hidden="true"
      className={className}
      dpr={[1, MAX_DPR[quality]]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 0, 8.4], fov: 45, near: 0.1, far: 30 }}
      gl={{
        alpha: true,
        antialias: quality !== "low",
        depth: true,
        powerPreference: quality === "low" ? "default" : "high-performance",
        preserveDrawingBuffer: false,
        stencil: false,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(new THREE.Color("#080b10"), 0);
        onReady?.();
      }}
      style={{ pointerEvents: "none" }}
    >
      <fog attach="fog" args={["#080b10", 7.2, 13.5]} />
      <WebGLLifecycle
        onContextLost={onContextLost}
        onContextRestored={onContextRestored}
      />
      <Suspense fallback={null}>
        <ObservatoryWorld
          quality={quality}
          sceneSelector={sceneSelector}
          defaultScene={defaultScene}
          onSceneChange={onSceneChange}
        />
      </Suspense>
    </Canvas>
  );
}

export default ObservatoryCanvas;
