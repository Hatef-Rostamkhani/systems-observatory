export const OBSERVATORY_SCENES = [
  "hero",
  "impact",
  "experience",
  "work",
  "contact",
] as const;

export type ObservatoryScene = (typeof OBSERVATORY_SCENES)[number];

export type ObservatoryQuality = "low" | "balanced" | "high";

export type ObservatoryQualityPreference = ObservatoryQuality | "auto";

export interface ObservatorySceneSample {
  from: ObservatoryScene;
  to: ObservatoryScene;
  /** Normalized progress from `from` to `to`. */
  progress: number;
}

export type ObservatoryFallbackReason =
  | "loading"
  | "user-disabled"
  | "reduced-motion"
  | "save-data"
  | "webgl-unavailable"
  | "context-lost"
  | "runtime-error";

export interface ObservatoryEffectsState {
  enabled: boolean;
  reason: ObservatoryFallbackReason | null;
  quality: ObservatoryQuality;
}

export function isObservatoryScene(value: string): value is ObservatoryScene {
  return (OBSERVATORY_SCENES as readonly string[]).includes(value);
}
