CREATE TABLE `review_cache` (
	`id` integer PRIMARY KEY NOT NULL CHECK (`id` = 1),
	`payload` text NOT NULL,
	`fetched_at` integer NOT NULL
);
