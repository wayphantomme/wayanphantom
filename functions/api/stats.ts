interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Env {
  DB?: D1Database;
  REPLIZ_ACCESS_KEY?: string;
  REPLIZ_SECRET_KEY?: string;
}

interface EventContext {
  env: Env;
  waitUntil(promise: Promise<unknown>): void;
}

type StatsRow = {
  platform: string;
  count: number;
  fetched_at: number;
};

const DAY_SECONDS = 24 * 60 * 60;
const ACCOUNTS = [
  { platform: "instagram", id: "6938e8a23ab1564c299de40c", field: "followersCount" },
  { platform: "tiktok", id: "6938fe7e15ed9a2502d9d66d", field: "followersCount" },
  { platform: "youtube", id: "6b10c8638a21479a80cfe09c", field: "subscribersCount" },
  { platform: "threads", id: "6b10c8028a21479a80cfdf7d", field: "followersCount" },
] as const;

function jsonResponse(body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}

function toPayload(rows: StatsRow[]): Record<string, unknown> {
  const payload: Record<string, unknown> = { updatedAt: null };
  let newest = 0;
  for (const row of rows) {
    if (typeof row.count === "number") payload[row.platform] = row.count;
    if (row.fetched_at > newest) newest = row.fetched_at;
  }
  if (newest > 0) payload.updatedAt = new Date(newest * 1000).toISOString();
  return payload;
}

async function readLatest(db: D1Database): Promise<StatsRow[]> {
  const result = await db
    .prepare(
      `SELECT platform, count, fetched_at
       FROM social_stats
       WHERE id IN (SELECT MAX(id) FROM social_stats GROUP BY platform)`,
    )
    .all<StatsRow>();
  return result.results ?? [];
}

async function refreshStats(env: Env): Promise<void> {
  if (!env.DB || !env.REPLIZ_ACCESS_KEY || !env.REPLIZ_SECRET_KEY) return;

  const auth = btoa(`${env.REPLIZ_ACCESS_KEY}:${env.REPLIZ_SECRET_KEY}`);
  const fetchedAt = Math.floor(Date.now() / 1000);

  await Promise.all(
    ACCOUNTS.map(async (account) => {
      try {
        const response = await fetch(
          `https://api.repliz.com/public/account/${account.id}/statistic`,
          { headers: { Authorization: `Basic ${auth}` } },
        );
        if (!response.ok) return;
        const data = (await response.json()) as Record<string, unknown>;
        const count = data[account.field];
        if (typeof count !== "number" || !Number.isFinite(count)) return;
        await env.DB!.prepare(
          "INSERT INTO social_stats (platform, count, fetched_at) VALUES (?, ?, ?)",
        )
          .bind(account.platform, Math.round(count), fetchedAt)
          .run();
      } catch {
        // Keep the last stored numbers if one platform fails.
      }
    }),
  );
}

export async function onRequestGet(context: EventContext): Promise<Response> {
  const { env } = context;

  try {
    if (!env.DB) return jsonResponse({ updatedAt: null });

    const rows = await readLatest(env.DB);
    const newest = rows.reduce((max, row) => Math.max(max, row.fetched_at || 0), 0);
    const stale = newest === 0 || Math.floor(Date.now() / 1000) - newest > DAY_SECONDS;

    if (!stale) return jsonResponse(toPayload(rows));

    if (rows.length > 0) {
      context.waitUntil(refreshStats(env));
      return jsonResponse(toPayload(rows));
    }

    await refreshStats(env);
    const fresh = await readLatest(env.DB);
    return jsonResponse(toPayload(fresh));
  } catch {
    return jsonResponse({ updatedAt: null });
  }
}
