import type { ObservatoryScene } from "./types";

export interface ObservatorySceneModel {
  readonly nodeCount: number;
  readonly positions: Record<ObservatoryScene, Float32Array>;
  /** Pairs of node indices used by the shared line topology. */
  readonly edges: Uint16Array;
  readonly phases: Float32Array;
  readonly weights: Float32Array;
}

const TAU = Math.PI * 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;

  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4_294_967_296;
  };
}

function setPoint(
  target: Float32Array,
  index: number,
  x: number,
  y: number,
  z: number,
): void {
  const offset = index * 3;
  target[offset] = x;
  target[offset + 1] = y;
  target[offset + 2] = z;
}

function makeHero(nodeCount: number, random: () => number): Float32Array {
  const target = new Float32Array(nodeCount * 3);

  for (let index = 0; index < nodeCount; index += 1) {
    const shell = index % 5;
    const theta = index * GOLDEN_ANGLE + (random() - 0.5) * 0.28;
    const radius = 0.5 + shell * 0.54 + random() * 0.22;
    const latitude = Math.sin(index * 1.71) * 0.5;

    setPoint(
      target,
      index,
      Math.cos(theta) * radius * 1.23,
      Math.sin(theta) * radius * 0.72 + latitude * 0.28,
      Math.sin(theta * 1.63) * 0.62 + (random() - 0.5) * 0.38,
    );
  }

  return target;
}

function makeImpact(nodeCount: number, random: () => number): Float32Array {
  const target = new Float32Array(nodeCount * 3);
  const hubs = [
    [-1.95, 0.78, -0.15],
    [1.62, 0.98, 0.12],
    [-1.28, -1.1, 0.2],
    [1.78, -0.84, -0.2],
  ] as const;

  for (let index = 0; index < nodeCount; index += 1) {
    const hub = hubs[index % hubs.length];
    const orbitIndex = Math.floor(index / hubs.length);
    const theta = orbitIndex * GOLDEN_ANGLE + (index % hubs.length) * 0.71;
    const radius = 0.2 + (orbitIndex % 5) * 0.105 + random() * 0.08;

    setPoint(
      target,
      index,
      hub[0] + Math.cos(theta) * radius * 1.28,
      hub[1] + Math.sin(theta) * radius,
      hub[2] + Math.sin(theta * 1.7) * radius * 0.8,
    );
  }

  return target;
}

function makeExperience(nodeCount: number, random: () => number): Float32Array {
  const target = new Float32Array(nodeCount * 3);

  for (let index = 0; index < nodeCount; index += 1) {
    const t = nodeCount === 1 ? 0 : index / (nodeCount - 1);
    const chapter = Math.round(t * 6);
    const localOffset = (index % 4) - 1.5;

    setPoint(
      target,
      index,
      -3.3 + t * 6.6 + (random() - 0.5) * 0.08,
      Math.sin(t * TAU * 1.55) * 0.38 + localOffset * 0.075,
      Math.cos(t * TAU * 2.1) * 0.34 + (chapter % 2 === 0 ? 0.13 : -0.13),
    );
  }

  return target;
}

function makeWork(nodeCount: number, random: () => number): Float32Array {
  const target = new Float32Array(nodeCount * 3);
  const hubs = [
    [-2.15, 0.16, -0.05],
    [0, 0.42, 0.22],
    [2.15, -0.08, -0.18],
  ] as const;

  for (let index = 0; index < nodeCount; index += 1) {
    const cluster = index % 3;
    const hub = hubs[cluster];
    const localIndex = Math.floor(index / 3);
    const theta = localIndex * GOLDEN_ANGLE + cluster * 0.53;
    const radius = 0.18 + Math.sqrt(localIndex + 1) * 0.105;

    setPoint(
      target,
      index,
      hub[0] + Math.cos(theta) * radius * 0.92,
      hub[1] + Math.sin(theta) * radius * 0.83,
      hub[2] + (random() - 0.5) * 0.72 + Math.sin(theta) * 0.12,
    );
  }

  return target;
}

function makeContact(nodeCount: number, random: () => number): Float32Array {
  const target = new Float32Array(nodeCount * 3);

  for (let index = 0; index < nodeCount; index += 1) {
    const t = nodeCount === 1 ? 1 : index / (nodeCount - 1);
    const theta = t * TAU * 5.5 + (random() - 0.5) * 0.16;
    const radius = (1 - t) * 1.32 + 0.035;

    setPoint(
      target,
      index,
      -3.1 + t * 5.65,
      Math.cos(theta) * radius,
      Math.sin(theta) * radius * 0.7,
    );
  }

  return target;
}

function makeEdges(nodeCount: number): Uint16Array {
  const pairs: number[] = [];

  for (let index = 0; index < nodeCount - 1; index += 1) {
    pairs.push(index, index + 1);
  }

  for (let index = 0; index < nodeCount; index += 3) {
    pairs.push(index, (index + 7) % nodeCount);
  }

  for (let index = 1; index < nodeCount; index += 8) {
    pairs.push(index, (index + Math.floor(nodeCount / 3)) % nodeCount);
  }

  return Uint16Array.from(pairs);
}

/**
 * Builds every chapter from seeded math so server/client renders and route
 * transitions always share the same visual topology.
 */
export function createObservatorySceneModel(nodeCount: number): ObservatorySceneModel {
  const safeNodeCount = Math.max(12, Math.min(120, Math.round(nodeCount)));
  const phases = new Float32Array(safeNodeCount);
  const weights = new Float32Array(safeNodeCount);
  const metadataRandom = mulberry32(0x8f31c2a7 + safeNodeCount);

  for (let index = 0; index < safeNodeCount; index += 1) {
    phases[index] = metadataRandom() * TAU;
    weights[index] = 0.25 + metadataRandom() * 0.75;
  }

  return {
    nodeCount: safeNodeCount,
    positions: {
      hero: makeHero(safeNodeCount, mulberry32(0x12d4f6a1)),
      impact: makeImpact(safeNodeCount, mulberry32(0x20a739cd)),
      experience: makeExperience(safeNodeCount, mulberry32(0x315af0e2)),
      work: makeWork(safeNodeCount, mulberry32(0x4cc81b75)),
      contact: makeContact(safeNodeCount, mulberry32(0x5fa9213e)),
    },
    edges: makeEdges(safeNodeCount),
    phases,
    weights,
  };
}
