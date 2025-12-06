import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const decks = sqliteTable("decks", {
    id: integer("id").primaryKey({ autoIncrement: true}),
    title: text("title").notNull(), 
    numberOfCards: integer("numberOfCards").notNull(),
    date: text("date").default(new Date().toISOString()).notNull(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
});

export const cards = sqliteTable("cards", {
    cardId: integer("cardId").primaryKey( {autoIncrement: true}),
    deckId: integer("deckId")
        .notNull()
        .references(() => decks.id, {onDelete: "cascade"}),
    front: text("front").notNull(),
    back: text("back").notNull(),
    date: text("date").default(new Date().toISOString()).notNull(),
});

export const users = sqliteTable("users", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    username: text("username").notNull().unique(),
    password_hash: text("password").notNull(),
})

export const sessions = sqliteTable("sessions", {
  id: text("id").notNull().primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  expiresAt: integer("expires_at").notNull(),
});