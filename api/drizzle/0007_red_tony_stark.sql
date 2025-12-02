CREATE TABLE `users` (
	`userId` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`username` text NOT NULL,
	`password` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_username_unique` ON `users` (`username`);--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_cards` (
	`cardId` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`deckId` integer NOT NULL,
	`front` text NOT NULL,
	`back` text NOT NULL,
	`date` text DEFAULT '2025-12-02T21:38:55.887Z' NOT NULL,
	FOREIGN KEY (`deckId`) REFERENCES `decks`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_cards`("cardId", "deckId", "front", "back", "date") SELECT "cardId", "deckId", "front", "back", "date" FROM `cards`;--> statement-breakpoint
DROP TABLE `cards`;--> statement-breakpoint
ALTER TABLE `__new_cards` RENAME TO `cards`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_decks` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`numberOfCards` integer NOT NULL,
	`date` text DEFAULT '2025-12-02T21:38:55.886Z' NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_decks`("id", "title", "numberOfCards", "date") SELECT "id", "title", "numberOfCards", "date" FROM `decks`;--> statement-breakpoint
DROP TABLE `decks`;--> statement-breakpoint
ALTER TABLE `__new_decks` RENAME TO `decks`;