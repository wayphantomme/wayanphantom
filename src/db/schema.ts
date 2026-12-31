import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const linkClicks = sqliteTable("link_clicks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});

export const socialStats = sqliteTable("social_stats", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  platform: text("platform").notNull(),
  count: integer("count").notNull(),
  fetchedAt: integer("fetched_at").notNull(),
});

export const chatRate = sqliteTable("chat_rate", {
  ip: text("ip").primaryKey(),
  windowStart: integer("window_start").notNull(),
  count: integer("count").notNull(),
});
