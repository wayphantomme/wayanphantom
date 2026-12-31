Personal site for Wayan Phantom Megaditha, built with Astro as a static site plus two Cloudflare Pages Functions. Deploy on Cloudflare Pages with the Astro framework preset, build command `npm run build`, output directory `dist`, and Node 22.23.4 or newer (Astro 7 requires Node 22+; set `NODE_VERSION` if needed). The home page is `/` and the link-in-bio page is `/linktree`. Offer cards on `/linktree` come from `src/data/offers.ts`.

## Database and storage

D1 binding `DB` points at the existing database `wayanphantom-db` (id `95bb9ac4-6d2d-470a-a48b-7e63dfd92d65`) in `wrangler.toml`. The schema lives in `src/db/schema.ts`, and SQL migrations live in `/migrations`. Generate a new migration with `npm run db:generate`. Apply pending migrations to the remote database with `npm run db:migrate:remote`. That command needs Wrangler auth in your own environment. Do not commit tokens or account IDs.

`/api/stats` reads cached follower counts from D1 and refreshes them from the Repliz Public API when the newest row is missing or older than 24 hours. `/api/click` records linktree clicks. Both run as Pages Functions in `/functions`.

Set these Cloudflare Pages secrets for Production (and Preview if you want counts there too). Never commit the values:

- `REPLIZ_ACCESS_KEY`
- `REPLIZ_SECRET_KEY`
- `GEMINI_API_KEY` for the home-page chat. The Pages Function `POST /api/chat` reads this on the server only. If it is missing, the chat replies `Chat lagi belum aktif`.

If the secrets are missing, `/api/stats` still returns the last stored numbers, or an empty object, with HTTP 200.

R2 binding `BUCKET` for bucket `wayanphantom-assets` is present in `wrangler.toml` but commented out. R2 is not enabled on the account yet, and the bucket has not been created. Leave the block commented so Cloudflare Pages Git builds keep working. To use it later: enable R2 in the Cloudflare dashboard, create the bucket `wayanphantom-assets`, then uncomment the `[[r2_buckets]]` block.
