import { NextRequest, NextResponse } from "next/server";

const ALLOWED_HOSTS = new Set([
  "prod-1.storage.jamendo.com",
  "prod-2.storage.jamendo.com",
  "mp3l.jamendo.com",
  "mp3d.jamendo.com",
  "storage.jamendo.com",
]);

export async function GET(request: NextRequest) {
  const src = request.nextUrl.searchParams.get("src");
  if (!src) {
    return NextResponse.json({ error: "Missing stream." }, { status: 400 });
  }

  let target: URL;
  try {
    target = new URL(src);
  } catch {
    return NextResponse.json({ error: "Invalid stream." }, { status: 400 });
  }

  if (target.protocol !== "https:" || !ALLOWED_HOSTS.has(target.hostname)) {
    return NextResponse.json({ error: "Invalid stream host." }, { status: 400 });
  }

  try {
    const headers: HeadersInit = { Accept: "audio/*,*/*" };
    const range = request.headers.get("range");
    if (range) headers.Range = range;

    const upstream = await fetch(target.toString(), {
      headers,
      cache: "no-store",
    });

    if (!upstream.ok && upstream.status !== 206) {
      return NextResponse.json({ error: "Stream unavailable." }, { status: 502 });
    }

    if (!upstream.body) {
      return NextResponse.json({ error: "Stream unavailable." }, { status: 502 });
    }

    const contentType = upstream.headers.get("content-type") || "audio/mpeg";
    const contentLength = upstream.headers.get("content-length");
    const contentRange = upstream.headers.get("content-range");
    const acceptRanges = upstream.headers.get("accept-ranges");
    const out = new Headers({
      "Content-Type": contentType.startsWith("audio/") || contentType.includes("mpeg")
        ? contentType
        : "audio/mpeg",
      "Cache-Control": "public, max-age=300",
    });
    if (contentLength) out.set("Content-Length", contentLength);
    if (contentRange) out.set("Content-Range", contentRange);
    if (acceptRanges) out.set("Accept-Ranges", acceptRanges);

    return new NextResponse(upstream.body, {
      status: upstream.status,
      headers: out,
    });
  } catch {
    return NextResponse.json({ error: "Stream unavailable." }, { status: 502 });
  }
}
