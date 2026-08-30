"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, SkipForward, Volume2 } from "lucide-react";
import { AudioVisualizer } from "@/components/AudioVisualizer";
import type { MusicTrack } from "@/lib/music";

type PlayerStatus = "idle" | "loading" | "playing" | "paused" | "error";

const TARGET_VOLUME = 0.4;
const CACHE_MS = 45_000;

let tracksCache: MusicTrack[] | null = null;
let tracksCachedAt = 0;

function shuffle<T>(list: T[]): T[] {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const queueRef = useRef<MusicTrack[]>([]);
  const indexRef = useRef(0);
  const failedRef = useRef<Set<string>>(new Set());
  const volumeRef = useRef(TARGET_VOLUME);
  const playingRef = useRef(false);

  const [status, setStatus] = useState<PlayerStatus>("idle");
  const [track, setTrack] = useState<MusicTrack | null>(null);
  const [volume, setVolume] = useState(TARGET_VOLUME);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const audio = new Audio();
    audio.preload = "none";
    audio.loop = false;
    audio.volume = 0;
    audio.setAttribute("playsinline", "true");
    audio.setAttribute("webkit-playsinline", "true");
    audioRef.current = audio;

    return () => {
      if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audioRef.current = null;
    };
  }, []);

  const fadeTo = useCallback((target: number, thenPause = false) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);

    const step = () => {
      const diff = target - audio.volume;
      if (Math.abs(diff) < 0.012) {
        audio.volume = target;
        if (thenPause) audio.pause();
        fadeRef.current = null;
        return;
      }
      audio.volume = Math.max(0, Math.min(1, audio.volume + diff * 0.12));
      fadeRef.current = requestAnimationFrame(step);
    };

    fadeRef.current = requestAnimationFrame(step);
  }, []);

  const loadQueue = useCallback(async (force = false) => {
    const fresh =
      tracksCache &&
      tracksCache.length > 0 &&
      Date.now() - tracksCachedAt < CACHE_MS &&
      !force;

    if (fresh) {
      queueRef.current = tracksCache!;
      return tracksCache!;
    }

    const response = await fetch("/api/music", { cache: "no-store" });
    const payload = (await response.json()) as { tracks?: MusicTrack[] };
    const tracks = shuffle(payload.tracks ?? []).filter((item) => item.id && item.audio);

    if (!response.ok || tracks.length === 0) {
      throw new Error("unavailable");
    }

    tracksCache = tracks;
    tracksCachedAt = Date.now();
    queueRef.current = tracks;
    return tracks;
  }, []);

  const startTrack = useCallback(
    async (next: MusicTrack) => {
      const audio = audioRef.current;
      if (!audio) return;

      setTrack(next);
      setStatus("loading");
      audio.pause();
      audio.volume = 0;
      // Play Jamendo CDN directly — browser can stream it; a Node proxy + Web Audio
      // graph was silencing playback (CORS / expired signed URLs / muted MediaElementSource).
      audio.src = next.audio;
      audio.load();

      try {
        await audio.play();
        playingRef.current = true;
        setStatus("playing");
        fadeTo(volumeRef.current);
      } catch {
        failedRef.current.add(next.id);
        playingRef.current = false;
        throw new Error("playback");
      }
    },
    [fadeTo]
  );

  const playFromQueue = useCallback(
    async (fromIndex?: number) => {
      const queue = queueRef.current;
      if (queue.length === 0) return;

      const start = fromIndex ?? indexRef.current;
      for (let offset = 0; offset < queue.length; offset += 1) {
        const idx = (start + offset) % queue.length;
        const candidate = queue[idx];
        if (failedRef.current.has(candidate.id)) continue;
        indexRef.current = idx;
        try {
          await startTrack(candidate);
          return;
        } catch {
          continue;
        }
      }

      // Signed URLs may have expired — refresh once and retry.
      try {
        failedRef.current.clear();
        await loadQueue(true);
        const refreshed = queueRef.current;
        for (let offset = 0; offset < refreshed.length; offset += 1) {
          const idx = ((fromIndex ?? 0) + offset) % refreshed.length;
          indexRef.current = idx;
          try {
            await startTrack(refreshed[idx]);
            return;
          } catch {
            continue;
          }
        }
      } catch {
        // fall through
      }

      playingRef.current = false;
      setStatus("error");
    },
    [loadQueue, startTrack]
  );

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (status === "paused" && audio.src) {
      try {
        audio.volume = 0;
        await audio.play();
        playingRef.current = true;
        setStatus("playing");
        fadeTo(volumeRef.current);
      } catch {
        // URL may have expired while paused — restart from queue.
        setStatus("loading");
        try {
          await loadQueue(true);
          await playFromQueue(indexRef.current);
        } catch {
          setStatus("error");
        }
      }
      return;
    }

    setStatus("loading");
    try {
      await loadQueue();
      await playFromQueue(indexRef.current);
    } catch {
      playingRef.current = false;
      setStatus("error");
    }
  }, [fadeTo, loadQueue, playFromQueue, status]);

  const pause = useCallback(() => {
    playingRef.current = false;
    setStatus("paused");
    fadeTo(0, true);
  }, [fadeTo]);

  const next = useCallback(async () => {
    if (queueRef.current.length === 0) {
      try {
        await loadQueue();
      } catch {
        setStatus("error");
        return;
      }
    }
    await playFromQueue(indexRef.current + 1);
  }, [loadQueue, playFromQueue]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onEnded = () => {
      if (!playingRef.current) return;
      void playFromQueue(indexRef.current + 1);
    };

    const onError = () => {
      const current = queueRef.current[indexRef.current];
      if (current) failedRef.current.add(current.id);
      if (playingRef.current) void playFromQueue(indexRef.current + 1);
      else if (status !== "idle") setStatus("error");
    };

    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    return () => {
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
  }, [playFromQueue, status]);

  const onVolume = (value: number) => {
    const nextVolume = Math.max(0, Math.min(1, value));
    volumeRef.current = nextVolume;
    setVolume(nextVolume);
    const audio = audioRef.current;
    if (audio && status === "playing") audio.volume = nextVolume;
  };

  const label =
    status === "loading"
      ? "Loading"
      : status === "error"
        ? "Music unavailable"
        : status === "playing" || status === "paused"
          ? track?.name ?? "Music"
          : "Music";

  const artistLine = track
    ? `${track.artist_name} · Jamendo`
    : status === "error"
      ? "Try again"
      : "Ambient";

  return (
    <div
      className={`music-player group inline-flex max-w-[220px] items-center gap-2 rounded-md border px-2 py-1.5 sm:max-w-[280px] ${
        status === "playing" ? "music-player--on" : ""
      }`}
    >
      <button
        type="button"
        onClick={() => (status === "playing" ? pause() : void play())}
        aria-label={status === "playing" ? "Pause music" : "Play music"}
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm text-foreground/80 hover:text-foreground"
      >
        {status === "playing" ? (
          <Pause className="h-3.5 w-3.5" />
        ) : (
          <Play className="h-3.5 w-3.5" />
        )}
      </button>

      <div className="hidden sm:block">
        <AudioVisualizer active={status === "playing"} reducedMotion={reducedMotion} />
      </div>

      <div className="min-w-0 flex-1 text-left">
        <p className="truncate text-[10px] font-mono uppercase tracking-[0.14em] text-foreground/75">
          {status === "error" ? "! " : ""}
          {label}
        </p>
        <p className="hidden truncate text-[9px] font-mono uppercase tracking-[0.12em] text-foreground/40 sm:block">
          {artistLine}
        </p>
      </div>

      {track?.license_ccurl ? (
        <a
          href={track.license_ccurl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-[8px] font-mono uppercase tracking-[0.16em] text-foreground/35 hover:text-foreground/70 sm:inline"
          title="Creative Commons license"
        >
          CC
        </a>
      ) : null}

      <button
        type="button"
        onClick={() => void next()}
        aria-label="Next track"
        className="hidden h-6 w-6 shrink-0 items-center justify-center text-foreground/50 hover:text-foreground sm:flex"
      >
        <SkipForward className="h-3 w-3" />
      </button>

      <label className="hidden items-center gap-1 text-foreground/45 lg:flex">
        <Volume2 className="h-3 w-3" />
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          aria-label="Volume"
          onChange={(e) => onVolume(Number(e.target.value))}
          className="music-volume h-1 w-12 appearance-none rounded-full bg-foreground/15"
        />
      </label>
    </div>
  );
}
