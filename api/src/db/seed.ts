import { db, connection } from "./index";
import { decks, cards, users, sessions } from "./schema";
import { faker } from "@faker-js/faker";
import { sql } from "drizzle-orm";
import { hash } from "@node-rs/argon2";

const hashOptions = {
  memoryCost: 19456,
  timeCost: 2,
  outputLen: 32,
  parallelism: 1,
};

async function seed() {
  console.log("Seeding the database...");

  // Clean the tables
  console.log("Cleaning existing data...");
  await db.delete(cards);
  await db.delete(decks);
  await db.delete(sessions);
  await db.delete(users);
  

  await db.run(
    sql`DELETE FROM sqlite_sequence WHERE name IN ('users', 'decks', 'cards')`
  );

  const seededUsers = [
    { name: "Josephina A", username: "jina1" , password: "Abcde12345"},
    { name: "Josephina B", username: "jina2" , password: "Abcde123456"},
    { name: "Josephina C", username: "jina3" , password: "Abcde1234567"},
    { name: "Josephina D", username: "jina4" , password: "Abcde12345678"},
    { name: "Josephina E", username: "jina5" , password: "Abcde123456789"},
  ]

  const activeUsers = [];
  for (const person of seededUsers) {
    const password_hash = await hash(person.password, hashOptions);
    const user = await db 
      .insert(users)
      .values({name: person.name, username: person.username, password_hash})
      .returning()
      .get();
    activeUsers.push(user);

  }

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
    "Types of Food",
    "Colors",
    "Words", 
    "Computers Images", 
    "Chickens", 
    "Runners", 
    "Games", 
    "Chairs"
  ];
  for (const user of activeUsers) {
    for (let i = 0; i < sampleDeckNames.length; i++) {
      const deck = await db
        .insert(decks)
        .values({
          userId: user.id,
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