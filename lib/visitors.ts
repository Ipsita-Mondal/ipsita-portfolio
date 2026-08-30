/**
 * Visitor count for the system-status footer.
 *
 * Wire `getVisitorCount` to a backend (KV, analytics DB, etc.) when one exists.
 * Returning `null` means no real count is available — the UI must not invent a number.
 */
export async function getVisitorCount(): Promise<number | null> {
  return null;
}

export function formatVisitorOrdinal(count: number): string {
  const abs = Math.abs(Math.trunc(count));
  const mod100 = abs % 100;
  const suffix =
    mod100 >= 11 && mod100 <= 13
      ? "th"
      : abs % 10 === 1
        ? "st"
        : abs % 10 === 2
          ? "nd"
          : abs % 10 === 3
            ? "rd"
            : "th";
  return `${abs.toLocaleString("en-US")}${suffix}`;
}
