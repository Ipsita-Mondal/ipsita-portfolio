"use client";

import type { CSSProperties } from "react";

const BAR_COUNT = 10;
const IDLE_SCALE = [0.22, 0.35, 0.28, 0.42, 0.3, 0.38, 0.25, 0.4, 0.32, 0.26];

type AudioVisualizerProps = {
  active: boolean;
  reducedMotion?: boolean;
};

export function AudioVisualizer({
  active,
  reducedMotion = false,
}: AudioVisualizerProps) {
  return (
    <span
      className={`music-eq flex h-3.5 items-end gap-[2px] ${
        active && !reducedMotion ? "music-eq--live" : ""
      }`}
      aria-hidden
    >
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <span
          key={i}
          className="music-eq-bar w-[2px] origin-bottom rounded-full bg-current"
          style={
            {
              height: "100%",
              transform: `scaleY(${IDLE_SCALE[i]})`,
              "--eq-delay": `${i * 0.07}s`,
              "--eq-duration": `${0.55 + (i % 4) * 0.12}s`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}
