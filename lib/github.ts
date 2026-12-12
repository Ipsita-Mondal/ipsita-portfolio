/**
 * GitHub contribution data for the 3D contribution tree.
 *
 * Without a token we read the public contribution calendar HTML (public
 * contributions only). If GITHUB_TOKEN is set (read:user), the GraphQL API is
 * used instead, which also counts private contributions shown on your profile.
 * Results are cached for an hour by Next's fetch cache.
 */
export const GITHUB_USER = process.env.GITHUB_USERNAME || "Ipsita-Mondal-30";
const REVALIDATE = 3600;

export type ContributionDay = { date: string; count: number; level: number };
export type ContributionData = {
  user: string;
  total: number; // all-time (since account creation)
  lastYear: number; // last 365 days
  longestStreak: number;
  activeDays: number;
  firstYear: number;
  recentLevels: number[]; // levels (0-4) for the last 365 days
  updatedAt: string;
};

async function accountYear(): Promise<number> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}`, {
      next: { revalidate: 86400 },
      headers: { Accept: "application/vnd.github+json", ...authHeader() },
    });
    if (res.ok) return new Date((await res.json()).created_at).getUTCFullYear();
  } catch {}
  return new Date().getUTCFullYear() - 2;
}

function authHeader(): Record<string, string> {
  return process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
}

async function yearViaHtml(year: number): Promise<ContributionDay[]> {
  const res = await fetch(
    `https://github.com/users/${GITHUB_USER}/contributions?from=${year}-01-01&to=${year}-12-31`,
    { next: { revalidate: REVALIDATE } }
  );
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const html = await res.text();
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>\s*([^<]*?)\s*<\/tool-tip>/g)) {
    const n = m[2].match(/^([\d,]+)\s+contribution/);
    counts.set(m[1], n ? parseInt(n[1].replace(/,/g, ""), 10) : 0);
  }
  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"\s+id="([^"]+)"\s+data-level="(\d)"/g)) {
    days.push({ date: m[1], level: Number(m[3]), count: counts.get(m[2]) ?? (Number(m[3]) > 0 ? 1 : 0) });
  }
  return days;
}

const LEVELS: Record<string, number> = {
  NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4,
};

async function yearViaGraphQL(year: number): Promise<ContributionDay[]> {
  const query = `query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify({
      query,
      variables: { login: GITHUB_USER, from: `${year}-01-01T00:00:00Z`, to: `${year}-12-31T23:59:59Z` },
    }),
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) throw new Error(`GitHub GraphQL ${res.status}`);
  const json = await res.json();
  const weeks = json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (!weeks) throw new Error("GitHub GraphQL: no data");
  return weeks.flatMap((w: any) =>
    w.contributionDays.map((d: any) => ({ date: d.date, count: d.contributionCount, level: LEVELS[d.contributionLevel] ?? 0 }))
  );
}

export async function getContributions(): Promise<ContributionData | null> {
  try {
    const nowYear = new Date().getUTCFullYear();
    const firstYear = await accountYear();
    const fetchYear = process.env.GITHUB_TOKEN ? yearViaGraphQL : yearViaHtml;
    const years = Array.from({ length: nowYear - firstYear + 1 }, (_, i) => firstYear + i);
    const all = (await Promise.all(years.map(fetchYear))).flat();

    const byDate = new Map<string, ContributionDay>();
    for (const d of all) byDate.set(d.date, d);
    const days = [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
    const today = new Date().toISOString().slice(0, 10);
    const past = days.filter((d) => d.date <= today);

    let streak = 0, longest = 0;
    for (const d of past) {
      streak = d.count > 0 ? streak + 1 : 0;
      longest = Math.max(longest, streak);
    }
    const last365 = past.slice(-365);
    return {
      user: GITHUB_USER,
      total: past.reduce((s, d) => s + d.count, 0),
      lastYear: last365.reduce((s, d) => s + d.count, 0),
      longestStreak: longest,
      activeDays: past.filter((d) => d.count > 0).length,
      firstYear,
      recentLevels: last365.map((d) => d.level),
      updatedAt: new Date().toISOString(),
    };
  } catch (e) {
    console.error("[github] contribution fetch failed", e);
    return null;
  }
}
