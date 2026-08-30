import { NextResponse } from "next/server";
import type { MusicTrack } from "@/lib/music";

type JamendoTrack = {
  id?: string | number;
  name?: string;
  artist_name?: string;
  duration?: number | string;
  audio?: string;
  audiodownload?: string;
  album_image?: string;
  image?: string;
  license_ccurl?: string;
};

type JamendoResponse = {
  headers?: { status?: string; error_message?: string };
  results?: JamendoTrack[];
};

const JAMENDO_TRACKS = "https://api.jamendo.com/v3.0/tracks/";

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function normalizeTrack(raw: JamendoTrack): MusicTrack | null {
  const id = String(raw.id ?? "").trim();
  const audio = String(raw.audio ?? "").trim();
  const name = String(raw.name ?? "").trim();
  const artist_name = String(raw.artist_name ?? "").trim();
  const duration = Number(raw.duration) || 0;
  const image = String(raw.album_image || raw.image || "").trim();
  const license_ccurl = String(raw.license_ccurl ?? "").trim();

  if (!id || !name || !artist_name || !audio) return null;
  if (!isHttpUrl(audio)) return null;
  if (audio.includes("/download/")) return null;

  return {
    id,
    name,
    artist_name,
    duration,
    audio,
    image: isHttpUrl(image) ? image : "",
    license_ccurl: isHttpUrl(license_ccurl) ? license_ccurl : "",
  };
}

function scoreTrack(track: MusicTrack) {
  const haystack = `${track.name} ${track.artist_name}`.toLowerCase();
  let score = 0;
  if (/(ambient|cinematic|meditation|drone|atmosphere|ethereal|instrumental|score|soothe)/.test(haystack)) score += 3;
  if (/(electronic|synth|minimal|dark)/.test(haystack)) score += 1;
  if (/(dance|rap|vocal|party|pop|club)/.test(haystack)) score -= 4;
  return score;
}

export async function GET() {
  const clientId = process.env.JAMENDO_CLIENT_ID;

  if (!clientId) {
    return NextResponse.json(
      { error: "Music service is not configured.", tracks: [] },
      { status: 500 }
    );
  }

  const params = new URLSearchParams({
    client_id: clientId,
    format: "json",
    limit: "20",
    vocalinstrumental: "instrumental",
    fuzzytags: "ambient cinematic electronic experimental",
    audioformat: "mp32",
    include: "licenses",
    order: "popularity_week",
  });

  try {
    const response = await fetch(`${JAMENDO_TRACKS}?${params.toString()}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Music unavailable.", tracks: [] },
        { status: 502 }
      );
    }

    const payload = (await response.json()) as JamendoResponse;
    if (payload.headers?.status && payload.headers.status !== "success") {
      return NextResponse.json(
        { error: "Music unavailable.", tracks: [] },
        { status: 502 }
      );
    }

    const seen = new Set<string>();
    const preferred: MusicTrack[] = [];
    const rest: MusicTrack[] = [];

    for (const raw of payload.results ?? []) {
      const track = normalizeTrack(raw);
      if (!track || seen.has(track.id)) continue;
      seen.add(track.id);
      if (scoreTrack(track) < 0) rest.push(track);
      else preferred.push(track);
    }

    preferred.sort((a, b) => scoreTrack(b) - scoreTrack(a));
    const tracks = [...preferred, ...rest].slice(0, 10);

    if (tracks.length === 0) {
      return NextResponse.json(
        { error: "Music unavailable.", tracks: [] },
        { status: 502 }
      );
    }

    return NextResponse.json({ tracks });
  } catch {
    return NextResponse.json(
      { error: "Music unavailable.", tracks: [] },
      { status: 502 }
    );
  }
}
