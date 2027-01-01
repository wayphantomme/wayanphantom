const BODY = "google-site-verification: googlea3a3519beb89f243.html\n";

export function onRequest(): Response {
  return new Response(BODY, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
