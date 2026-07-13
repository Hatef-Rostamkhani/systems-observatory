"use client";

import { useId } from "react";

import styles from "./observatory.module.css";

export interface ObservatoryFallbackProps {
  animated?: boolean;
  className?: string;
}

interface FallbackNode {
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

const FALLBACK_NODES: readonly FallbackNode[] = Array.from(
  { length: 30 },
  (_, index) => {
    const angle = index * Math.PI * (3 - Math.sqrt(5));
    const ring = 58 + (index % 7) * 29;

    return {
      // Round generated SVG coordinates so server and browser math engines
      // serialize identical values during hydration.
      x: Number((720 + Math.cos(angle) * ring * 1.35).toFixed(3)),
      y: Number((392 + Math.sin(angle) * ring * 0.82).toFixed(3)),
      radius: 2.2 + (index % 4) * 0.72,
      opacity: 0.34 + (index % 5) * 0.095,
    };
  },
);

function joinClassNames(...values: Array<string | false | undefined>): string {
  return values.filter(Boolean).join(" ");
}

/** Lightweight SVG/CSS equivalent used while WebGL is gated or unavailable. */
export function ObservatoryFallback({
  animated = false,
  className,
}: ObservatoryFallbackProps) {
  const rawId = useId();
  const gradientId = `observatory-gradient-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div
      aria-hidden="true"
      className={joinClassNames(
        styles.fallback,
        animated && styles.fallbackAnimated,
        className,
      )}
    >
      <svg
        className={styles.fallbackSvg}
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff8a48" />
            <stop offset="48%" stopColor="#63c9ff" />
            <stop offset="100%" stopColor="#a879ff" />
          </linearGradient>
          <radialGradient id={`${gradientId}-halo`}>
            <stop offset="0%" stopColor="#63c9ff" stopOpacity=".17" />
            <stop offset="100%" stopColor="#63c9ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className={styles.fallbackNetwork}>
          <circle cx="720" cy="392" r="228" fill={`url(#${gradientId}-halo)`} />
          <ellipse
            cx="720"
            cy="392"
            rx="286"
            ry="143"
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeOpacity=".11"
          />
          <ellipse
            cx="720"
            cy="392"
            rx="205"
            ry="242"
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeOpacity=".08"
            transform="rotate(62 720 392)"
          />

          {FALLBACK_NODES.map((node, index) => {
            const next = FALLBACK_NODES[(index + 5) % FALLBACK_NODES.length];
            return (
              <line
                // Stable, generated constants make index safe here.
                key={`line-${index}`}
                x1={node.x}
                y1={node.y}
                x2={next.x}
                y2={next.y}
                stroke={`url(#${gradientId})`}
                strokeOpacity=".075"
                strokeWidth="1"
              />
            );
          })}

          {FALLBACK_NODES.map((node, index) => (
            <circle
              key={`node-${index}`}
              className={styles.fallbackNode}
              cx={node.x}
              cy={node.y}
              r={node.radius}
              fill={`url(#${gradientId})`}
              fillOpacity={node.opacity}
              style={{ animationDelay: `${-index * 170}ms` }}
            />
          ))}

          <circle
            className={styles.fallbackCore}
            cx="720"
            cy="392"
            r="16"
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeOpacity=".55"
          />
          <circle cx="720" cy="392" r="3.5" fill="#d7f2ff" fillOpacity=".72" />
        </g>
      </svg>
    </div>
  );
}
