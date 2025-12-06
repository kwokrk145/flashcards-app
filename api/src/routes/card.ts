import { Hono } from "hono";
import { db } from "../db";
import { cards, decks } from "../db/schema";
import { and, or, count, eq, like, SQL, sql, desc, asc } from "drizzle-orm";
import { createCardSchema, getCardSchema, getCardsSchema, queryParamsSchema, updateCardSchema } from "../validators/schema";
import { zValidator } from "@hono/zod-validator"; 
import { HTTPException } from "hono/http-exception";
import { paginated, success } from "../validators/response";
import { Context } from "../lib/context";
import { authGuard } from "../middleware/auth-guard";

const cardsRoute = new Hono<Context>(); 

cardsRoute.get("/decks/:deckId/cards",
    authGuard,
    zValidator("query", queryParamsSchema),
    zValidator("param", getCardsSchema),
    async (c) => {
        const { deckId } = c.req.valid("param");
        const { search, page = 1, limit: currLimit = 20, sort = "desc" } = c.req.valid("query");
        const user = c.get("user");

        const limit = Math.min(currLimit, 100);

        const deck = await db.select().from(decks).where(eq(decks.id, deckId)).get();
        if (!deck) {
            throw new HTTPException(404, { message: "Deck not found" });
        }

        if (deck.userId !== user!.id) {
            throw new HTTPException(403, { message: "Forbidden resource" });
        }
        const whereClause: (SQL | undefined)[] = [eq(cards.deckId, deckId)];
        const orderByClause: SQL[] = [];
        if (search) {
            whereClause.push(or(like(cards.front,`%${search}%`), like(cards.back, `%${search}%`)));
        }
        if (sort === "desc") {
            orderByClause.push(desc(cards.date));
        } else if (sort === "asc") {
            orderByClause.push(asc(cards.date));
        }

        const offset = (page - 1) * limit;
        const [allCards, [{ totalCount }]] = await Promise.all([
            db
                .select()
                .from(cards)
                .where(and(...whereClause))
                .orderBy(...orderByClause)
                .limit(limit)
                .offset(offset),
            db
                .select({ totalCount: count() })
                .from(cards)
                .where(and(...whereClause)),
        ]);
        return c.json({
                success: true,
                message: "Cards retrieved successfully!",
                data: allCards,
                meta: {
                  page,
                  limit,
                  totalPages: Math.ceil(totalCount / limit),
                  totalCount 
                }
            });
    }
);

cardsRoute.get("/decks/:deckId/cards/:cardId",
    authGuard,
    zValidator("param", getCardSchema),
    async (c) => {
        const { deckId, cardId } = c.req.valid("param");
        const user = c.get("user");
        const deck = await db.select().from(decks).where(eq(decks.id, deckId)).get();
        if (!deck) {
            throw new HTTPException(404, { message: "Deck not found" });
        }

        if (deck.userId !== user!.id) {
            throw new HTTPException(403, { message: "Forbidden resource" });
        }
        const card = await db
            .select()
            .from(cards)
            .where(and(eq(cards.deckId, deckId), eq(cards.cardId, cardId)))
            .get();
        if (!card) {
            throw new HTTPException(404, { message: "Card cannot be found" });
        }
        return c.json({
                success: true,
                message: "Card successfully retrieved",
                data: card
        });
    },
);

cardsRoute.delete("/decks/:deckId/cards/:cardId",
    authGuard,
    zValidator("param", getCardSchema),
    async (c) => {
        const { deckId, cardId } = c.req.valid("param");
        const user = c.get("user");
        const deck = await db.select().from(decks).where(eq(decks.id, deckId)).get();
        if (!deck) {
            throw new HTTPException(404, { message: "Deck not found" });
        }

        if (deck.userId !== user!.id) {
            throw new HTTPException(403, { message: "Forbidden resource" });
        }

        const card = await db
            .select()
            .from(cards)
            .where(and(eq(cards.cardId, cardId), eq(cards.deckId, deckId)))
            .get();
        
        if (!card) {
            throw new HTTPException(404, { message: "Card not found" });
        }
        const deletedCard = db.transaction((ca) => {
            const deleted = ca
                .delete(cards)
                .where(and(eq(cards.cardId, cardId), eq(cards.deckId, deckId)))
                .returning()
                .get();
            if (!deleted) {
                return null;
            }
            ca
                .update(decks)
                .set({ numberOfCards: sql`${decks.numberOfCards} - 1` })
                .where(eq(decks.id, deckId))
                .run();
        return deleted;

        });
        return c.json({
            success: true,
            message: "Card deleted successfully!",
            data: deletedCard
        });
    },
);

cardsRoute.post("/decks/:deckId/cards",
    authGuard,
    zValidator("param", getCardsSchema),
    zValidator("json", createCardSchema),
    async (c) => {
        const { deckId } = c.req.valid("param");
        const { front, back } = c.req.valid("json");

        const user = c.get("user");

        const deck = await db.select().from(decks).where(eq(decks.id, deckId)).get();
        if (!deck) {
            throw new HTTPException(404, { message: "Deck not found" });
        }

        if (deck.userId !== user!.id) {
            throw new HTTPException(403, { message: "Forbidden resource" });
        }
        const newCard = db.transaction((ca) => {
        const inserted = ca
            .insert(cards)
            .values({ front, back, deckId})
            .returning()
            .get();

        ca
            .update(decks)
            .set({ numberOfCards: sql`${decks.numberOfCards} + 1` })
            .where(eq(decks.id, deckId))
            .run();

        return inserted;
        });
        return c.json({
                success: true,
                message: "Card created sucessfully!",
                data: newCard
        }, 201);
    },
);

cardsRoute.patch("/decks/:deckId/cards/:cardId",
    authGuard,
    zValidator("param", getCardSchema),
    zValidator("json", updateCardSchema),
    async (c) => {
        const { deckId, cardId } = c.req.valid("param");
        const { front, back } = c.req.valid("json");
        const user = c.get("user");
        const deck = await db.select().from(decks).where(eq(decks.id, deckId)).get();
        if (!deck) {
            throw new HTTPException(404, { message: "Deck not found" });
        }

        if (deck.userId !== user!.id) {
            throw new HTTPException(403, { message: "Forbidden resource" });
        }
        const card = await db
            .select()
            .from(cards)
            .where(and(eq(cards.cardId, cardId), eq(cards.deckId, deckId)))
            .get();
        
        if (!card) {
            throw new HTTPException(404, { message: "Card not found" });
        }

        const updatedCard = await db
            .update(cards)
            .set( {front, back})
            .where(and(eq(cards.cardId, cardId), eq(cards.deckId, deckId)))
            .returning()
            .get();
        return c.json({
                success: true,
                message: "Card updated successfully!",
                data: updatedCard});
    },
);

export default cardsRoute;