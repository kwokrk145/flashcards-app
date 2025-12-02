import { Hono } from "hono";
import { db } from "../db";
import { decks } from "../db/schema";
import { and, asc, count, desc, eq, like, SQL } from "drizzle-orm";
import { createDeckSchema, updateDeckSchema, getDeckSchema, queryParamsSchema } from "../validators/schema";
import { zValidator } from "@hono/zod-validator"; 
import { HTTPException } from "hono/http-exception";
import { paginated, success } from "../validators/response";



const decksRoute = new Hono();

decksRoute.get("/decks", zValidator("query", queryParamsSchema), async (c) => {
    const { search, page = 1, limit: currLimit = 20, sort = "desc" } = c.req.valid("query");
    const limit = Math.min(currLimit, 100);
    const orderByClause: SQL[] = [];
    if (sort === "desc") {
        orderByClause.push(desc(decks.date));
    } else if (sort === "asc") {
        orderByClause.push(asc(decks.date))
    }


    const whereClause: (SQL | undefined)[] = [];
    if (search) {
        whereClause.push(like(decks.title, `%${search}%`));
    }

    const offset = (page - 1) * limit;
    const [allDecks, [{ totalCount }]] = await Promise.all([
        db
            .select()
            .from(decks)
            .where(and(...whereClause))
            .orderBy(...orderByClause)
            .limit(limit)
            .offset(offset),
        db
            .select({ totalCount: count() })
            .from(decks)
            .where(and(...whereClause)),
    ]);
    
  return c.json({
          success: true,
          message: "Decks retrieved successfully",
          data: allDecks,
          meta: {
              page,
              limit,
              totalPages: Math.ceil(totalCount / limit),
              totalCount 
          }
      }, 200);
}); 

decksRoute.get("/decks/:id",
    zValidator("param", getDeckSchema),
    async (c) => {
    const id = parseInt(c.req.param("id"));
    
    const deck = await db.select().from(decks).where(eq(decks.id, id)).get();
    if (!deck) {
        throw new HTTPException(404, { message: "deck not found"});
    }
    return c.json({
            success: true,
            message: "Deck retrieved successfully",
            data: deck,
        }, 200)
    
});

decksRoute.delete("/decks/:id", 
    zValidator("param", getDeckSchema),
    async (c) => {
    const id = parseInt(c.req.param("id"));
    const deletedDeck = await db
        .delete(decks)
        .where(eq(decks.id, id))
        .returning()
        .get();
    if (!deletedDeck) {
        throw new HTTPException(404, {message: "Deck not found"});
    }
    return c.json({
        success: true,
        message: "Deck deleted successfully!",
        data: deletedDeck
    });
});

decksRoute.post(
    "/decks", 
    zValidator("json", createDeckSchema), 
    async (c) => {
        const { title } = await c.req.json();
        const newDeck = await db
            .insert(decks)
            .values({
                title,
                numberOfCards: 0,
            })
            .returning()
            .get();
    return c.json({
        success: true,
        message: "Deck created successfully!",
        data: newDeck
    }, 201);
    });

decksRoute.patch("/decks/:id", 
    zValidator("json", updateDeckSchema),
    async (c) => {
    const id = parseInt(c.req.param("id"));
    const { title } = await c.req.json();
    const updatedDeck = await db
        .update(decks)
        .set({ title })
        .where(eq(decks.id, id))
        .returning()
        .get();
    if (!updatedDeck) {
        throw new HTTPException(404, { message: "Deck not found"});
    }
    return c.json({
                success: true,
                message: "Deck updated successfully!",
                data: updatedDeck
            });
    },
);

export default decksRoute;