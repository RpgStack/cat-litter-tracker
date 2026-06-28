CREATE TABLE `cat_litters` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`brand` text NOT NULL,
	`name` text NOT NULL,
	`type` text NOT NULL,
	`price` real NOT NULL,
	`rating` integer NOT NULL,
	`notes` text,
	`created_at` text NOT NULL
);
