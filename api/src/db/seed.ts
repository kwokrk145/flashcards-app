import { db, connection } from "./index";
import { decks, cards } from "./schema";
import { faker } from "@faker-js/faker";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("Seeding the database...");

  // Clean the tables
  console.log("Cleaning existing data...");
  await db.delete(cards);
  await db.delete(decks);

  await db.run(
    sql`DELETE FROM sqlite_sequence WHERE name IN ('decks', 'cards')`
  );

  const sampleDeckNames = [
    "Chinese Vocabulary",
    "English Vocabulary",
    "JavaScript Syntax",
    "Python Syntax",
    "HTML Syntax",
    "Types of Animals",
    "Types of Cats",
    "Computer Ethics Notes",
    "DiffEQ Equations",
    "Types of Fruits",
    "Computers",
    "Schools",
    "Coffee",
    "Phones",
    "Running Tricks",
    "Sleeping Habits",
    "Types of Food"
  ];
  for (let i = 0; i < sampleDeckNames.length; i++) {
    const deck = await db
      .insert(decks)
      .values({
        title: sampleDeckNames[i],
        numberOfCards: 0,
      })
      .returning()
      .get();
    
      const numCards = faker.number.int({ min: 1, max: 400});
      for (let j = 0; j < numCards; j++) {
        await db.insert(cards).values({
          deckId: deck.id,
          front: faker.lorem.sentence({min: 5, max: 10}),
          back: faker.lorem.sentence({min: 5, max: 10}),
        });
      }

      await db
        .update(decks)
        .set({ numberOfCards: numCards })
        .where(sql`id=${deck.id}`);
  }
  console.log("Seeding completed successfully!");
}

seed()
  .catch((e) => {
    console.error("Seeding failed:");
    console.error(e);
  })
  .finally(() => {
    connection.close();
  });