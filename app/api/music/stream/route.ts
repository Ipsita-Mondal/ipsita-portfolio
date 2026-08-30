import { NextRequest, NextResponse } from "next/server";
import {
  fetchJamendoTrackAudio,
  isJamendoHost,
  proxyJamendoAudio,
} from "@/lib/jamendo";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id")?.trim() ?? "";
  const src = request.nextUrl.searchParams.get("src")?.trim() ?? "";
  const clientId = process.env.JAMENDO_CLIENT_ID;

  if (!clientId) {
    return NextResponse.json({ error: "Music service is not configured." }, { status: 500 });
  }

  try {
    let audioUrl: string | null = null;

    if (id) {
      if (!/^\d+$/.test(id)) {
        return NextResponse.json({ error: "Invalid track." }, { status: 400 });
      }
      audioUrl = await fetchJamendoTrackAudio(id, clientId);
    } else if (src) {
      try {
        const target = new URL(src);
        if (target.protocol === "https:" && isJamendoHost(target.hostname)) {
          audioUrl = target.toString();
        }
      } catch {
        audioUrl = null;
      }
    } else {
      return NextResponse.json({ error: "Missing stream." }, { status: 400 });
    }

    if (!audioUrl) {
      return NextResponse.json({ error: "Stream unavailable." }, { status: 502 });
    }

    return await proxyJamendoAudio(audioUrl, request);
  } catch {
    return NextResponse.json({ error: "Stream unavailable." }, { status: 502 });
  }
}
