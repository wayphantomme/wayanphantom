import { googleReviews } from "../../src/data/reviews";

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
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
  request: Request;
  env: Env;
  waitUntil(promise: Promise<unknown>): void;
}

type ReviewItem = {
  name: string;
  rating: number;
  textOriginal: string;
  textEnglish: string;
  updatedAt: string;
};

type ReviewsPayload = {
  averageRating: number;
  totalReviewCount: number;
  reviews: ReviewItem[];
};

type ReplizReview = {
  description?: string;
  owner?: { name?: string };
  review?: { rating?: number; updatedAt?: string };
};

type ReplizPage = {
  docs?: ReplizReview[];
  nextToken?: string;
  summary?: { averageRating?: number; totalReviewCount?: number };
};

const ACCOUNT_ID = "6b31a39ecb2cc1a650ab908d";
const CACHE_SECONDS = 21600;
const ALLOWED_ORIGIN = "https://wayanphantom.vercel.app";
const CACHE_KEY = "https://wayanphantom.pages.dev/api/reviews";
const SEPARATOR = "————————";

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("Origin");
  if (origin === ALLOWED_ORIGIN) {
    return {
      "access-control-allow-origin": ALLOWED_ORIGIN,
      "access-control-allow-methods": "GET, OPTIONS",
      vary: "Origin",
    };
  }
  return {};
}

function jsonResponse(request: Request, body: ReviewsPayload, cacheable = true): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": cacheable
        ? `public, max-age=300, s-maxage=${CACHE_SECONDS}`
        : "no-store",
      ...corsHeaders(request),
    },
  });
}

function fallbackPayload(): ReviewsPayload {
  return {
    averageRating: 5,
    totalReviewCount: 6,
    reviews: googleReviews.items.map((item) => ({
      name: item.name,
      rating: item.stars,
      textOriginal: item.text,
      textEnglish: item.text,
      updatedAt: "",
    })),
  };
}

function firstBlock(text: string): string {
  return text.split(SEPARATOR)[0]?.trim() ?? "";
}

function parseReviewText(raw: string): { textOriginal: string; textEnglish: string } {
  const text = raw.trim();
  const originalMarker = "(Original)";
  const translatedMarker = "(Translated by Google)";
  if (text.includes(originalMarker)) {
    const [before, after = ""] = text.split(originalMarker);
    const english = firstBlock(before.replace(translatedMarker, ""));
    const original = firstBlock(after);
    return {
      textOriginal: original || english || text,
      textEnglish: english || original || text,
    };
  }
  const plain = firstBlock(text) || text;
  return { textOriginal: plain, textEnglish: plain };
}

function shortName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "Google";
  if (parts.length === 1) return parts[0];
  const initial = parts[parts.length - 1]?.[0]?.toUpperCase() ?? "";
  return initial ? `${parts[0]} ${initial}.` : parts[0];
}

function isOwnerAccount(name: string): boolean {
  return name.toLowerCase().includes("megatha");
}

async function fetchAllReviews(env: Env): Promise<ReviewsPayload> {
  if (!env.REPLIZ_ACCESS_KEY || !env.REPLIZ_SECRET_KEY) {
    throw new Error("missing repliz credentials");
  }

  const auth = btoa(`${env.REPLIZ_ACCESS_KEY}:${env.REPLIZ_SECRET_KEY}`);
  const docs: ReplizReview[] = [];
  let nextToken = "";
  let summary: ReplizPage["summary"];

  for (let page = 0; page < 10; page += 1) {
    const url = new URL("https://api.repliz.com/public/content");
    url.searchParams.set("accountId", ACCOUNT_ID);
    url.searchParams.set("type", "review");
    if (nextToken) url.searchParams.set("nextToken", nextToken);

    const response = await fetch(url, {
      headers: { Authorization: `Basic ${auth}` },
    });
    if (!response.ok) throw new Error("repliz request failed");

    const data = (await response.json()) as ReplizPage;
    docs.push(...(data.docs ?? []));
    if (!summary && data.summary) summary = data.summary;
    nextToken = data.nextToken ?? "";
    if (!nextToken) break;
  }

  const reviews = docs
    .map((item) => {
      const fullName = item.owner?.name?.trim() ?? "";
      const parsed = parseReviewText(item.description ?? "");
      return {
        fullName,
        name: shortName(fullName),
        rating: item.review?.rating ?? 0,
        textOriginal: parsed.textOriginal,
        textEnglish: parsed.textEnglish,
        updatedAt: item.review?.updatedAt ?? "",
      };
    })
    .filter(
      (item) =>
        item.rating === 5 &&
        item.textOriginal.length > 0 &&
        !isOwnerAccount(item.fullName),
    )
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
    .slice(0, 6)
    .map(({ fullName: _fullName, ...item }) => item);

  return {
    averageRating: summary?.averageRating ?? 5,
    totalReviewCount: summary?.totalReviewCount ?? reviews.length,
    reviews,
  };
}

async function readStored(db: D1Database): Promise<ReviewsPayload | null> {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS review_cache (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        payload TEXT NOT NULL,
        fetched_at INTEGER NOT NULL
      )`,
    )
    .run();

  const row = await db
    .prepare("SELECT payload FROM review_cache WHERE id = 1")
    .first<{ payload: string }>();
  if (!row?.payload) return null;

  try {
    return JSON.parse(row.payload) as ReviewsPayload;
  } catch {
    return null;
  }
}

async function writeStored(db: D1Database, payload: ReviewsPayload): Promise<void> {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS review_cache (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        payload TEXT NOT NULL,
        fetched_at INTEGER NOT NULL
      )`,
    )
    .run();
  await db
    .prepare(
      `INSERT INTO review_cache (id, payload, fetched_at) VALUES (1, ?, ?)
       ON CONFLICT(id) DO UPDATE SET payload = excluded.payload, fetched_at = excluded.fetched_at`,
    )
    .bind(JSON.stringify(payload), Math.floor(Date.now() / 1000))
    .run();
}

export async function onRequestOptions(context: EventContext): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(context.request),
  });
}

export async function onRequestGet(context: EventContext): Promise<Response> {
  const { request, env } = context;
  const cache = caches.default;
  const cached = await cache.match(CACHE_KEY);
  if (cached) {
    const payload = (await cached.json()) as ReviewsPayload;
    return jsonResponse(request, payload);
  }

  try {
    const fresh = await fetchAllReviews(env);
    const storedBody = JSON.stringify(fresh);
    context.waitUntil(
      cache.put(
        CACHE_KEY,
        new Response(storedBody, {
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": `public, s-maxage=${CACHE_SECONDS}`,
          },
        }),
      ),
    );
    if (env.DB) context.waitUntil(writeStored(env.DB, fresh));
    return jsonResponse(request, fresh);
  } catch {
    if (env.DB) {
      try {
        const stored = await readStored(env.DB);
        if (stored) return jsonResponse(request, stored, false);
      } catch {
        // Fall through to the static reviews.
      }
    }
    return jsonResponse(request, fallbackPayload(), false);
  }
}
