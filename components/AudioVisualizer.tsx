"use client";

import { useEffect, useRef } from "react";

const BAR_COUNT = 10;

type AudioVisualizerProps = {
  analyser: AnalyserNode | null;
  active: boolean;
  reducedMotion?: boolean;
};

export function AudioVisualizer({
  analyser,
  active,
  reducedMotion = false,
}: AudioVisualizerProps) {
  const barsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const levelsRef = useRef<number[]>(new Array(BAR_COUNT).fill(0.18));

  useEffect(() => {
    if (!active || reducedMotion || !analyser) {
      levelsRef.current = new Array(BAR_COUNT).fill(0.18);
      barsRef.current.forEach((bar) => {
        if (bar) bar.style.transform = "scaleY(0.18)";
      });
      return;
    }

    const data = new Uint8Array(analyser.frequencyBinCount);
    let raf = 0;

    const tick = () => {
      analyser.getByteFrequencyData(data);
      const binSize = Math.max(1, Math.floor(data.length / (BAR_COUNT + 2)));

      for (let i = 0; i < BAR_COUNT; i += 1) {
        const start = i * binSize;
        let sum = 0;
        for (let j = 0; j < binSize; j += 1) sum += data[start + j] ?? 0;
        const next = Math.min(1, 0.12 + (sum / binSize / 255) * 0.88);
        levelsRef.current[i] += (next - levelsRef.current[i]) * 0.28;
        const bar = barsRef.current[i];
        if (bar) bar.style.transform = `scaleY(${levelsRef.current[i]})`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [analyser, active, reducedMotion]);

  return (
    <span className="music-eq flex h-3.5 items-end gap-0.5" aria-hidden>
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            barsRef.current[i] = el;
          }}
          className="music-eq-bar h-full w-0.5 origin-bottom rounded-full bg-current"
          style={{ transform: "scaleY(0.18)" }}
        />
      ))}
    </span>
  );
}
