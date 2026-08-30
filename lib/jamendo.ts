import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export const JAMENDO_TRACKS = "https://api.jamendo.com/v3.0/tracks/";

const UPSTREAM_HEADERS = {
  Accept: "audio/*,*/*",
  "User-Agent": "Mozilla/5.0 (compatible; PortfolioMusic/1.0)",
};

export function isJamendoHost(hostname: string) {
  return hostname === "jamendo.com" || hostname.endsWith(".jamendo.com");
}

export async function fetchJamendoTrackAudio(
  id: string,
  clientId: string
): Promise<string | null> {
  // `audioformat` combined with `id` returns zero results on Jamendo.
  const params = new URLSearchParams({
    client_id: clientId,
    format: "json",
    limit: "1",
    id,
  });

  const response = await fetch(`${JAMENDO_TRACKS}?${params.toString()}`, {
    headers: {
      Accept: "application/json",
      "User-Agent": "Mozilla/5.0 (compatible; PortfolioMusic/1.0)",
    },
    cache: "no-store",
  });
  if (!response.ok) return null;

  const payload = (await response.json()) as {
    results?: Array<{ audio?: string }>;
  };
  const audio = String(payload.results?.[0]?.audio ?? "").trim();
  if (!audio) return null;

  try {
    const url = new URL(audio);
    if (url.protocol === "https:" && isJamendoHost(url.hostname)) {
      return audio;
    }
  } catch {
    return null;
  }

  return null;
}

export async function jamendoAudioExists(audioUrl: string) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 4000);
  try {
    const response = await fetch(audioUrl, {
      headers: { ...UPSTREAM_HEADERS, Range: "bytes=0-255" },
      cache: "no-store",
      signal: ctrl.signal,
    });
    return response.ok || response.status === 206;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function proxyJamendoAudio(audioUrl: string, request: NextRequest) {
  const headers: HeadersInit = { ...UPSTREAM_HEADERS };
  const range = request.headers.get("range");
  if (range) headers.Range = range;

  const upstream = await fetch(audioUrl, {
    headers,
    cache: "no-store",
    redirect: "follow",
  });

  if (!upstream.ok && upstream.status !== 206) {
    return NextResponse.json({ error: "Stream unavailable." }, { status: 502 });
  }

  if (!upstream.body) {
    return NextResponse.json({ error: "Stream unavailable." }, { status: 502 });
  }

  const contentType = upstream.headers.get("content-type") || "audio/mpeg";
  const out = new Headers({
    "Content-Type":
      contentType.startsWith("audio/") || contentType.includes("mpeg")
        ? contentType
        : "audio/mpeg",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Expose-Headers": "Content-Length, Content-Range, Accept-Ranges",
  });

  const contentLength = upstream.headers.get("content-length");
  const contentRange = upstream.headers.get("content-range");
  const acceptRanges = upstream.headers.get("accept-ranges");
  if (contentLength) out.set("Content-Length", contentLength);
  if (contentRange) out.set("Content-Range", contentRange);
  if (acceptRanges) out.set("Accept-Ranges", acceptRanges);

  return new NextResponse(upstream.body, {
    status: upstream.status,
    headers: out,
  });
}
