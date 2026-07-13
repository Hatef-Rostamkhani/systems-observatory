"use client";

import { useFrame, useThree } from "@react-three/fiber";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type MutableRefObject,
} from "react";
import * as THREE from "three";

import { createObservatorySceneModel } from "./scene-model";
import type {
  ObservatoryQuality,
  ObservatoryScene,
  ObservatorySceneSample,
} from "./types";
import { useSceneTimeline } from "./use-scene-timeline";

const QUALITY_NODE_COUNT: Record<ObservatoryQuality, number> = {
  low: 36,
  balanced: 58,
  high: 84,
};

const SCENE_COLORS: Record<ObservatoryScene, THREE.Color> = {
  hero: new THREE.Color("#ff8a48"),
  impact: new THREE.Color("#4fd9ff"),
  experience: new THREE.Color("#8ca8ff"),
  work: new THREE.Color("#a879ff"),
  contact: new THREE.Color("#ffb76a"),
};

const BASE_NODE_COLOR = new THREE.Color("#6f87a3");

export interface ObservatoryWorldProps {
  quality: ObservatoryQuality;
  sceneSelector?: string;
  defaultScene?: ObservatoryScene;
  onSceneChange?: (scene: ObservatoryScene) => void;
}

function smoothStep(value: number): number {
  const clamped = Math.min(1, Math.max(0, value));
  return clamped * clamped * (3 - 2 * clamped);
}

function damp(current: number, target: number, lambda: number, delta: number): number {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * delta));
}

function usePointerParallax(): MutableRefObject<THREE.Vector2> {
  const pointer = useRef(new THREE.Vector2());

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!canHover.matches) {
      return;
    }

    const handlePointerMove = (event: PointerEvent): void => {
      pointer.current.set(
        (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1,
        -((event.clientY / Math.max(1, window.innerHeight)) * 2 - 1),
      );
    };

    const handlePointerLeave = (): void => {
      pointer.current.set(0, 0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return pointer;
}

interface NetworkProps extends ObservatoryWorldProps {
  sampleRef: MutableRefObject<ObservatorySceneSample>;
}

function ProceduralNetwork({
  quality,
  sampleRef,
  defaultScene = "hero",
  onSceneChange,
}: NetworkProps) {
  const nodeCount = QUALITY_NODE_COUNT[quality];
  const model = useMemo(() => createObservatorySceneModel(nodeCount), [nodeCount]);
  const currentPositionsRef = useRef(
    new Float32Array(model.positions[defaultScene]),
  );
  const linePositions = useMemo(
    () => new Float32Array((model.edges.length / 2) * 2 * 3),
    [model.edges.length],
  );
  const groupRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const lineAttributeRef = useRef<THREE.BufferAttribute>(null);
  const lineMaterialRef = useRef<THREE.LineBasicMaterial>(null);
  const nodeMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const pointer = usePointerParallax();
  const { size } = useThree();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const accent = useMemo(() => new THREE.Color(), []);
  const nodeColor = useMemo(() => new THREE.Color(), []);
  const lastScene = useRef<ObservatoryScene | null>(null);
  const callbackRef = useRef(onSceneChange);

  useEffect(() => {
    callbackRef.current = onSceneChange;
  }, [onSceneChange]);

  useLayoutEffect(() => {
    // Quality can change after a viewport/device-hint update. Recreate the
    // mutable position buffer alongside the new model so frame updates never
    // read beyond a lower-quality typed array.
    const currentScene = sampleRef.current.from ?? defaultScene;
    currentPositionsRef.current = new Float32Array(model.positions[currentScene]);

    const nodes = nodesRef.current;
    if (nodes) {
      nodes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    }
  }, [defaultScene, model, sampleRef]);

  useFrame((state, delta) => {
    const nodes = nodesRef.current;
    const lines = lineAttributeRef.current;
    const group = groupRef.current;
    if (!nodes || !lines || !group) {
      return;
    }

    const safeDelta = Math.min(delta, 1 / 20);
    const currentPositions = currentPositionsRef.current;
    const sample = sampleRef.current;
    const transition = smoothStep(sample.progress);
    const fromPositions = model.positions[sample.from];
    const toPositions = model.positions[sample.to];
    const response = 1 - Math.exp(-safeDelta * 7.5);
    const time = state.clock.elapsedTime;

    accent.copy(SCENE_COLORS[sample.from]).lerp(SCENE_COLORS[sample.to], transition);

    let centroidX = 0;
    let centroidY = 0;
    let centroidZ = 0;

    for (let index = 0; index < model.nodeCount; index += 1) {
      const offset = index * 3;
      const targetX = THREE.MathUtils.lerp(
        fromPositions[offset],
        toPositions[offset],
        transition,
      );
      const targetY = THREE.MathUtils.lerp(
        fromPositions[offset + 1],
        toPositions[offset + 1],
        transition,
      );
      const targetZ = THREE.MathUtils.lerp(
        fromPositions[offset + 2],
        toPositions[offset + 2],
        transition,
      );

      currentPositions[offset] += (targetX - currentPositions[offset]) * response;
      currentPositions[offset + 1] += (targetY - currentPositions[offset + 1]) * response;
      currentPositions[offset + 2] += (targetZ - currentPositions[offset + 2]) * response;

      const x = currentPositions[offset];
      const y = currentPositions[offset + 1];
      const z = currentPositions[offset + 2];
      centroidX += x;
      centroidY += y;
      centroidZ += z;

      const pulse = 1 + Math.sin(time * (0.58 + model.weights[index] * 0.48) + model.phases[index]) * 0.13;
      const scale = (0.72 + model.weights[index] * 0.92) * pulse;
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      nodes.setMatrixAt(index, dummy.matrix);

      nodeColor
        .copy(BASE_NODE_COLOR)
        .lerp(accent, 0.42 + model.weights[index] * 0.5);
      nodes.setColorAt(index, nodeColor);
    }

    nodes.instanceMatrix.needsUpdate = true;
    if (nodes.instanceColor) {
      nodes.instanceColor.needsUpdate = true;
    }

    const lineArray = lines.array as Float32Array;
    for (let edge = 0; edge < model.edges.length; edge += 2) {
      const lineOffset = (edge / 2) * 6;
      const fromOffset = model.edges[edge] * 3;
      const toOffset = model.edges[edge + 1] * 3;

      lineArray[lineOffset] = currentPositions[fromOffset];
      lineArray[lineOffset + 1] = currentPositions[fromOffset + 1];
      lineArray[lineOffset + 2] = currentPositions[fromOffset + 2];
      lineArray[lineOffset + 3] = currentPositions[toOffset];
      lineArray[lineOffset + 4] = currentPositions[toOffset + 1];
      lineArray[lineOffset + 5] = currentPositions[toOffset + 2];
    }
    lines.needsUpdate = true;

    const lineMaterial = lineMaterialRef.current;
    if (lineMaterial) {
      lineMaterial.color.copy(accent).lerp(BASE_NODE_COLOR, 0.34);
      lineMaterial.opacity = 0.14 + Math.sin(time * 0.45) * 0.018;
    }

    const nodeMaterial = nodeMaterialRef.current;
    if (nodeMaterial) {
      nodeMaterial.opacity = 0.78 + Math.sin(time * 0.34) * 0.035;
    }

    const invCount = 1 / model.nodeCount;
    const core = coreRef.current;
    if (core) {
      core.position.set(
        centroidX * invCount,
        centroidY * invCount,
        centroidZ * invCount,
      );
      core.scale.setScalar(0.82 + Math.sin(time * 0.72) * 0.08);
      const coreMaterial = core.material as THREE.MeshBasicMaterial;
      coreMaterial.color.copy(accent);
    }

    const mobile = size.width < 720;
    group.position.x = damp(group.position.x, mobile ? 0 : 0.92, 4, safeDelta);
    group.position.y = damp(group.position.y, mobile ? -0.12 : 0, 4, safeDelta);
    group.rotation.y = damp(group.rotation.y, pointer.current.x * 0.105, 3.7, safeDelta);
    group.rotation.x = damp(group.rotation.x, -pointer.current.y * 0.075, 3.7, safeDelta);
    group.rotation.z = Math.sin(time * 0.07) * 0.012;

    const dominantScene = transition >= 0.5 ? sample.to : sample.from;
    if (lastScene.current !== dominantScene) {
      lastScene.current = dominantScene;
      callbackRef.current?.(dominantScene);
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments frustumCulled={false} renderOrder={1}>
        <bufferGeometry>
          <bufferAttribute
            ref={lineAttributeRef}
            attach="attributes-position"
            args={[linePositions, 3]}
            usage={THREE.DynamicDrawUsage}
          />
        </bufferGeometry>
        <lineBasicMaterial
          ref={lineMaterialRef}
          transparent
          opacity={0.15}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      <instancedMesh
        ref={nodesRef}
        args={[undefined, undefined, model.nodeCount]}
        frustumCulled={false}
        renderOrder={2}
      >
        <icosahedronGeometry args={[0.064, quality === "low" ? 0 : 1]} />
        <meshBasicMaterial
          ref={nodeMaterialRef}
          transparent
          opacity={0.8}
          depthWrite={false}
          vertexColors
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </instancedMesh>

      <mesh ref={coreRef} renderOrder={3}>
        <icosahedronGeometry args={[0.19, 2]} />
        <meshBasicMaterial
          wireframe
          transparent
          opacity={0.32}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export function ObservatoryWorld(props: ObservatoryWorldProps) {
  const sampleRef = useSceneTimeline(props.sceneSelector, props.defaultScene);

  return <ProceduralNetwork {...props} sampleRef={sampleRef} />;
}
