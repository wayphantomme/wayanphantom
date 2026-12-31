CREATE TABLE `social_stats` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`platform` text NOT NULL,
	`count` integer NOT NULL,
	`fetched_at` integer NOT NULL
);
