CREATE TABLE `sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` integer NOT NULL,
	`expires_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`userId`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_cards` (
	`cardId` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`deckId` integer NOT NULL,
	`front` text NOT NULL,
	`back` text NOT NULL,
	`date` text DEFAULT '2025-12-02T22:43:34.457Z' NOT NULL,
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
	`date` text DEFAULT '2025-12-02T22:43:34.457Z' NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_decks`("id", "title", "numberOfCards", "date") SELECT "id", "title", "numberOfCards", "date" FROM `decks`;--> statement-breakpoint
DROP TABLE `decks`;--> statement-breakpoint
ALTER TABLE `__new_decks` RENAME TO `decks`;