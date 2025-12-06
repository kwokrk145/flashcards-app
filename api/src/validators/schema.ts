import { z } from "zod";
import { zValidator } from "@hono/zod-validator";
import { ZodError } from "zod";

export const createDeckSchema = z.object({
    title: z
        .string()
        .min(1, "Title is required")
        .max(100, "Title must be 100 characters or less")
        .regex(/^[a-zA-Z0-9\s]+$/, "Title must contain only alphanumeric characters and spaces"),
});

export const updateDeckSchema = createDeckSchema.partial();

export const getDeckSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const queryParamsSchema = z.object({
    search: z.string().optional(),
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().optional(),
    sort: z.enum(["asc", "desc"]).optional(),
});

export const createCardSchema = z.object({
    front: z
        .string()
        .min(1, "Front text is required")
        .max(500, "Front text must be 500 characters or less"),
    back: z
        .string()
        .min(1, "Back text is required")
        .max(1000, "Back text must be 500 characters or less"),
});

export const updateCardSchema = createCardSchema.partial();

export const getCardsSchema = z.object({
    deckId: z.coerce.number().int().positive(),
});

export const getCardSchema = z.object({
    deckId: z.coerce.number().int().positive(),
    cardId: z.coerce.number().int().positive(),
});



export function safeValidator(type: "json" | "query" | "param", schema: any) {
  return zValidator(type, schema, (result) => {
    if (!result.success) {
      throw new ZodError(result.error.issues as any);
    }
  });
}

export const signUpSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(50, "Name must be 50 characters or less"),
    
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be 20 characters or less"),
  
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .refine(
      (value) => {
        return (
          /[a-z]/.test(value) && /[A-Z]/.test(value) && /[0-9]/.test(value)
        );
      },
      {
        message: "Password must contain at least one lowercase letter, one uppercase letter, and one number"
      }
    ),
});

export const signInSchema = z.object({
  username: z.string(),
  password: z.string(),
})