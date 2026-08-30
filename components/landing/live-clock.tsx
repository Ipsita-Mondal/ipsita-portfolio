"use client";

import { useEffect, useState } from "react";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function timezoneAbbrev(date: Date) {
  const iana = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (iana === "Asia/Kolkata" || iana === "Asia/Calcutta") return "IST";

  return (
    new Intl.DateTimeFormat("en-US", { timeZoneName: "short" })
      .formatToParts(date)
      .find((p) => p.type === "timeZoneName")?.value ?? ""
  );
}

export function formatLiveClock(date: Date) {
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short" }).toUpperCase();
  const day = date.getDate();
  const month = date.toLocaleDateString("en-GB", { month: "short" }).toUpperCase();
  const year = date.getFullYear();
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  const tz = timezoneAbbrev(date);

  return `${weekday} · ${day} ${month}, ${year} · ${time}${tz ? ` ${tz}` : ""}`;
}

export function LiveClock() {
  const [label, setLabel] = useState("");

  useEffect(() => {
    const tick = () => setLabel(formatLiveClock(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time
      className="block font-mono text-[11px] tracking-[0.08em] uppercase text-muted-foreground tabular-nums"
      suppressHydrationWarning
    >
      {label || "\u00A0"}
    </time>
  );
}
