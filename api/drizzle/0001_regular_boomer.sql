ALTER TABLE `decks` RENAME COLUMN "content" TO "title";--> statement-breakpoint
CREATE TABLE `cards` (
	`cardId` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`deckId` integer NOT NULL,
	`front` text NOT NULL,
	`back` text NOT NULL,
	FOREIGN KEY (`deckId`) REFERENCES `decks`(`id`) ON UPDATE no action ON DELETE cascade
);
