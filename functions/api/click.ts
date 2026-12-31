interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<unknown>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Env {
  DB?: D1Database;
}

interface EventContext {
  request: Request;
  env: Env;
}

const ALLOWED = new Set([
  "instagram",
  "tiktok",
  "youtube",
  "threads",
  "linkedin",
  "n8n",
  "github",
  "devto",
  "home",
]);

async function readSlug(request: Request): Promise<string | null> {
  const raw = await request.text();
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { slug?: unknown };
    return typeof parsed.slug === "string" ? parsed.slug : null;
  } catch {
    const params = new URLSearchParams(raw);
    return params.get("slug");
  }
}

export async function onRequestPost(context: EventContext): Promise<Response> {
  try {
    const slug = (await readSlug(context.request))?.trim().toLowerCase() ?? "";
    if (!ALLOWED.has(slug) || !context.env.DB) {
      return new Response(null, { status: 204 });
    }
    await context.env.DB.prepare("INSERT INTO link_clicks (slug) VALUES (?)")
      .bind(slug)
      .run();
  } catch {
    // Click counting is optional and must not break the page.
  }
  return new Response(null, { status: 204 });
}
