CREATE TABLE `chat_rate` (
	`ip` text PRIMARY KEY NOT NULL,
	`window_start` integer NOT NULL,
	`count` integer NOT NULL
);
