"use client";

import { useEffect, useRef, type MutableRefObject } from "react";

import {
  isObservatoryScene,
  type ObservatoryScene,
  type ObservatorySceneSample,
} from "./types";

interface SceneAnchor {
  scene: ObservatoryScene;
  center: number;
}

const DEFAULT_SAMPLE: ObservatorySceneSample = {
  from: "hero",
  to: "hero",
  progress: 0,
};

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function sampleAnchors(
  anchors: readonly SceneAnchor[],
  probe: number,
  defaultScene: ObservatoryScene,
): ObservatorySceneSample {
  if (anchors.length === 0) {
    return { from: defaultScene, to: defaultScene, progress: 0 };
  }

  if (anchors.length === 1 || probe <= anchors[0].center) {
    return { from: anchors[0].scene, to: anchors[0].scene, progress: 0 };
  }

  const last = anchors[anchors.length - 1];
  if (probe >= last.center) {
    return { from: last.scene, to: last.scene, progress: 0 };
  }

  for (let index = 0; index < anchors.length - 1; index += 1) {
    const from = anchors[index];
    const to = anchors[index + 1];

    if (probe <= to.center) {
      const distance = Math.max(1, to.center - from.center);
      return {
        from: from.scene,
        to: to.scene,
        progress: clamp01((probe - from.center) / distance),
      };
    }
  }

  return { from: last.scene, to: last.scene, progress: 0 };
}

/**
 * Tracks semantic DOM sections without putting React state on the scroll path.
 * Consumers read the mutable sample inside `useFrame`.
 */
export function useSceneTimeline(
  selector = "[data-scene]",
  defaultScene: ObservatoryScene = "hero",
): MutableRefObject<ObservatorySceneSample> {
  const sampleRef = useRef<ObservatorySceneSample>({
    ...DEFAULT_SAMPLE,
    from: defaultScene,
    to: defaultScene,
  });

  useEffect(() => {
    let anchors: SceneAnchor[] = [];
    let frame = 0;

    const updateSample = (): void => {
      frame = 0;
      const probe = window.scrollY + window.innerHeight * 0.48;
      sampleRef.current = sampleAnchors(anchors, probe, defaultScene);
    };

    const scheduleSample = (): void => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(updateSample);
      }
    };

    const refreshAnchors = (): void => {
      anchors = Array.from(document.querySelectorAll<HTMLElement>(selector))
        .map((element): SceneAnchor | null => {
          const scene = element.dataset.scene;
          if (!scene || !isObservatoryScene(scene)) {
            return null;
          }

          const bounds = element.getBoundingClientRect();
          return {
            scene,
            center: window.scrollY + bounds.top + bounds.height * 0.5,
          };
        })
        .filter((anchor): anchor is SceneAnchor => anchor !== null)
        .sort((left, right) => left.center - right.center);

      scheduleSample();
    };

    refreshAnchors();
    window.addEventListener("scroll", scheduleSample, { passive: true });
    window.addEventListener("resize", refreshAnchors, { passive: true });
    window.addEventListener("load", refreshAnchors, { once: true });

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(refreshAnchors);
    resizeObserver?.observe(document.documentElement);

    const mutationObserver =
      typeof MutationObserver === "undefined"
        ? null
        : new MutationObserver(refreshAnchors);
    mutationObserver?.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-scene"],
    });

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", scheduleSample);
      window.removeEventListener("resize", refreshAnchors);
      window.removeEventListener("load", refreshAnchors);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [defaultScene, selector]);

  return sampleRef;
}
