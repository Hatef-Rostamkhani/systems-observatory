"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";

import type { ObservatoryCanvasProps } from "./ObservatoryCanvas";
import { ObservatoryFallback } from "./ObservatoryFallback";
import styles from "./observatory.module.css";
import type {
  ObservatoryEffectsState,
  ObservatoryFallbackReason,
  ObservatoryQuality,
  ObservatoryQualityPreference,
  ObservatoryScene,
} from "./types";

const DynamicObservatoryCanvas = dynamic<ObservatoryCanvasProps>(
  () =>
    import("./ObservatoryCanvas").then((module) => module.ObservatoryCanvas),
  { ssr: false, loading: () => null },
);

type StoredPreference = "auto" | "on" | "off";

interface NavigatorWithConnection extends Navigator {
  connection?: {
    saveData?: boolean;
    addEventListener?: (type: "change", listener: () => void) => void;
    removeEventListener?: (type: "change", listener: () => void) => void;
  };
  deviceMemory?: number;
}

interface CanvasErrorBoundaryProps {
  children: ReactNode;
  onError: (error: Error, details: ErrorInfo) => void;
}

interface CanvasErrorBoundaryState {
  failed: boolean;
}

class CanvasErrorBoundary extends Component<
  CanvasErrorBoundaryProps,
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, details: ErrorInfo): void {
    this.props.onError(error, details);
  }

  render(): ReactNode {
    return this.state.failed ? null : this.props.children;
  }
}

export interface ObservatoryStageProps {
  className?: string;
  canvasClassName?: string;
  fallbackClassName?: string;
  quality?: ObservatoryQualityPreference;
  sceneSelector?: string;
  defaultScene?: ObservatoryScene;
  storageKey?: string;
  showEffectsToggle?: boolean;
  /** Replaces the built-in SVG fallback while preserving all gate behavior. */
  renderFallback?: (reason: ObservatoryFallbackReason) => ReactNode;
  onEffectsChange?: (state: ObservatoryEffectsState) => void;
  onSceneChange?: (scene: ObservatoryScene) => void;
  onWebGLContextLost?: (event: Event) => void;
  onWebGLContextRestored?: () => void;
  onRuntimeError?: (error: Error, details: ErrorInfo) => void;
}

function joinClassNames(...values: Array<string | false | undefined>): string {
  return values.filter(Boolean).join(" ");
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const attributes: WebGLContextAttributes = {
      alpha: true,
      failIfMajorPerformanceCaveat: true,
      powerPreference: "high-performance",
    };
    const context =
      canvas.getContext("webgl2", attributes) ??
      canvas.getContext("webgl", attributes) ??
      canvas.getContext("experimental-webgl", attributes);

    if (!context) {
      return false;
    }

    if ("getExtension" in context) {
      const loseContext = context.getExtension("WEBGL_lose_context");
      loseContext?.loseContext();
    }
    return true;
  } catch {
    return false;
  }
}

function resolveAdaptiveQuality(
  preference: ObservatoryQualityPreference,
): ObservatoryQuality {
  if (preference !== "auto") {
    return preference;
  }

  const navigatorWithHints = navigator as NavigatorWithConnection;
  const memory = navigatorWithHints.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency || 8;
  const shortViewport = Math.min(window.innerWidth, window.innerHeight);

  if (shortViewport < 540 || memory <= 4 || cores <= 4) {
    return "low";
  }
  if (window.innerWidth < 1180 || memory <= 8 || cores <= 8) {
    return "balanced";
  }
  return "high";
}

function useAdaptiveQuality(
  preference: ObservatoryQualityPreference,
  environmentReady: boolean,
): ObservatoryQuality {
  const [quality, setQuality] = useState<ObservatoryQuality>(
    preference === "auto" ? "balanced" : preference,
  );

  useEffect(() => {
    if (!environmentReady) {
      return;
    }

    let frame = 0;
    const update = (): void => {
      frame = 0;
      setQuality(resolveAdaptiveQuality(preference));
    };
    const schedule = (): void => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("resize", schedule);
    };
  }, [environmentReady, preference]);

  return quality;
}

export function ObservatoryStage({
  className,
  canvasClassName,
  fallbackClassName,
  quality: qualityPreference = "auto",
  sceneSelector = "[data-scene]",
  defaultScene = "hero",
  storageKey = "hatef-observatory-effects",
  showEffectsToggle = true,
  renderFallback,
  onEffectsChange,
  onSceneChange,
  onWebGLContextLost,
  onWebGLContextRestored,
  onRuntimeError,
}: ObservatoryStageProps) {
  const [environmentReady, setEnvironmentReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [saveData, setSaveData] = useState(false);
  const [webGLAvailable, setWebGLAvailable] = useState(false);
  const [preference, setPreference] = useState<StoredPreference>("auto");
  const [documentVisible, setDocumentVisible] = useState(true);
  const [canvasReady, setCanvasReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [runtimeFailed, setRuntimeFailed] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const quality = useAdaptiveQuality(qualityPreference, environmentReady);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as NavigatorWithConnection).connection;

    const updateEnvironment = (): void => {
      setReducedMotion(motionQuery.matches);
      setSaveData(Boolean(connection?.saveData));
      setDocumentVisible(document.visibilityState !== "hidden");
    };

    const initializationFrame = window.requestAnimationFrame(() => {
      try {
        const stored = window.localStorage.getItem(storageKey);
        setPreference(stored === "on" || stored === "off" ? stored : "auto");
      } catch {
        setPreference("auto");
      }

      updateEnvironment();
      setWebGLAvailable(detectWebGL());
      setEnvironmentReady(true);
    });

    motionQuery.addEventListener("change", updateEnvironment);
    connection?.addEventListener?.("change", updateEnvironment);
    document.addEventListener("visibilitychange", updateEnvironment);

    return () => {
      window.cancelAnimationFrame(initializationFrame);
      motionQuery.removeEventListener("change", updateEnvironment);
      connection?.removeEventListener?.("change", updateEnvironment);
      document.removeEventListener("visibilitychange", updateEnvironment);
    };
  }, [storageKey]);

  const systemAllowsEffects = !reducedMotion && !saveData;
  // Current OS/browser accessibility and data-saving preferences always take
  // precedence over a preference saved before those settings changed.
  const effectsRequested = systemAllowsEffects && preference !== "off";
  const shouldMountCanvas =
    environmentReady && webGLAvailable && effectsRequested && !runtimeFailed;

  let reason: ObservatoryFallbackReason | null = null;
  if (!environmentReady) {
    reason = "loading";
  } else if (runtimeFailed) {
    reason = "runtime-error";
  } else if (!webGLAvailable) {
    reason = "webgl-unavailable";
  } else if (!effectsRequested) {
    if (reducedMotion) {
      reason = "reduced-motion";
    } else if (saveData) {
      reason = "save-data";
    } else if (preference === "off") {
      reason = "user-disabled";
    }
  } else if (contextLost) {
    reason = "context-lost";
  } else if (!canvasReady) {
    reason = "loading";
  }

  const effectsEnabled = shouldMountCanvas && canvasReady && !contextLost;
  const fallbackReason = reason ?? "loading";

  useEffect(() => {
    if (environmentReady) {
      onEffectsChange?.({ enabled: effectsEnabled, reason, quality });
    }
  }, [effectsEnabled, environmentReady, onEffectsChange, quality, reason]);

  const persistPreference = useCallback(
    (nextPreference: Exclude<StoredPreference, "auto">): void => {
      setPreference(nextPreference);
      try {
        window.localStorage.setItem(storageKey, nextPreference);
      } catch {
        // Storage can be unavailable in hardened/private browsing contexts.
      }
    },
    [storageKey],
  );

  const handleToggle = (): void => {
    if (runtimeFailed) {
      setRuntimeFailed(false);
      setCanvasReady(false);
      setContextLost(false);
      setRetryKey((value) => value + 1);
      persistPreference("on");
      return;
    }

    const nextPreference = effectsRequested ? "off" : "on";
    if (nextPreference === "on") {
      setCanvasReady(false);
      setContextLost(false);
    }
    persistPreference(nextPreference);
  };

  const handleContextLost = useCallback(
    (event: Event): void => {
      setContextLost(true);
      setCanvasReady(false);
      onWebGLContextLost?.(event);
    },
    [onWebGLContextLost],
  );

  const handleContextRestored = useCallback((): void => {
    setContextLost(false);
    setCanvasReady(true);
    onWebGLContextRestored?.();
  }, [onWebGLContextRestored]);

  const handleRuntimeError = useCallback(
    (error: Error, details: ErrorInfo): void => {
      setRuntimeFailed(true);
      setCanvasReady(false);
      onRuntimeError?.(error, details);
    },
    [onRuntimeError],
  );

  const webGLUnavailable = environmentReady && !webGLAvailable;
  const toggleLabel = webGLUnavailable
    ? "Visual effects unavailable in this browser"
    : reducedMotion
      ? "Visual effects disabled by reduced motion preference"
      : saveData
        ? "Visual effects disabled by data saving preference"
        : runtimeFailed
          ? "Retry visual effects"
          : effectsRequested
            ? "Disable visual effects"
            : "Enable visual effects";

  return (
    <>
      <div
        className={joinClassNames(
          styles.stage,
          !documentVisible && styles.paused,
          className,
        )}
        data-effects-state={effectsEnabled ? "enabled" : fallbackReason}
        data-observatory-stage=""
      >
        <div className={styles.visualLayer} aria-hidden="true">
        <div
          className={joinClassNames(
            styles.fallbackLayer,
            effectsEnabled && styles.fallbackLayerHidden,
          )}
        >
          {renderFallback ? (
            renderFallback(fallbackReason)
          ) : (
            <ObservatoryFallback
              animated={fallbackReason === "loading" && !reducedMotion}
              className={fallbackClassName}
            />
          )}
        </div>

        {shouldMountCanvas ? (
          <CanvasErrorBoundary
            key={`observatory-canvas-${retryKey}`}
            onError={handleRuntimeError}
          >
            <DynamicObservatoryCanvas
              className={joinClassNames(styles.canvas, canvasClassName)}
              quality={quality}
              paused={!documentVisible}
              sceneSelector={sceneSelector}
              defaultScene={defaultScene}
              onReady={() => {
                setCanvasReady(true);
                setContextLost(false);
              }}
              onContextLost={handleContextLost}
              onContextRestored={handleContextRestored}
              onSceneChange={onSceneChange}
            />
          </CanvasErrorBoundary>
        ) : null}
        </div>
      </div>

      {showEffectsToggle ? (
        <button
          className={styles.effectsToggle}
          type="button"
          onClick={handleToggle}
          disabled={environmentReady && (!webGLAvailable || reducedMotion || saveData)}
          aria-pressed={effectsRequested}
          aria-label={toggleLabel}
          title={
            webGLUnavailable
              ? "WebGL visual effects are unavailable in this browser"
              : toggleLabel
          }
        >
          <span
            className={joinClassNames(
              styles.effectsIndicator,
              effectsEnabled && styles.effectsIndicatorActive,
            )}
            aria-hidden="true"
          />
          <span>Effects</span>
          <span className={styles.effectsValue}>
            {effectsEnabled ? "On" : "Off"}
          </span>
        </button>
      ) : null}
    </>
  );
}
