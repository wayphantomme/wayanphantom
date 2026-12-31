Personal one-page site for Wayan Phantom Megaditha, built with Astro as a static site. Deploy on Cloudflare Pages with the Astro framework preset, build command `npm run build`, output directory `dist`, and Node 22.23.4 or newer (Astro 7 requires Node 22+; set `NODE_VERSION` if needed). A later `/linktree` page can be added as `src/pages/linktree.astro` without changing this setup.

## Database and storage

The live site stays a static Astro build. D1 and R2 are prepared for later work, such as linktree click counting, and the current pages do not query them.

D1 binding `DB` points at the existing database `wayanphantom-db` (id `95bb9ac4-6d2d-470a-a48b-7e63dfd92d65`) in `wrangler.toml`. The example schema lives in `src/db/schema.ts`, and SQL migrations live in `/migrations`. Generate a new migration with `npm run db:generate`. Apply pending migrations to the remote database with `npm run db:migrate:remote`. That command needs Wrangler auth in your own environment. Do not commit tokens or account IDs.

R2 binding `BUCKET` for bucket `wayanphantom-assets` is present in `wrangler.toml` but commented out. R2 is not enabled on the account yet, and the bucket has not been created. Leave the block commented so Cloudflare Pages Git builds keep working. To use it later: enable R2 in the Cloudflare dashboard, create the bucket `wayanphantom-assets`, then uncomment the `[[r2_buckets]]` block.
