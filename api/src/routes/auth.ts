import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { signInSchema, signUpSchema } from "../validators/schema";
import { db } from "../db";
import { hash, verify } from "@node-rs/argon2"
import { users } from "../db/schema";
import { eq } from "drizzle-orm";
import { HTTPException } from "hono/http-exception";
import { lucia } from "../db/auth";
import type { Next } from "hono";
import type { Context } from "../lib/context";
import { authGuard } from "../middleware/auth-guard";

const authRoutes = new Hono<Context>();

const hashOptions = {
    memoryCost: 19456, 
    timeCost: 2,
    outputLen: 32,
    parallelism: 1,
}

authRoutes.post("/sign-in",
    zValidator("json", signInSchema),
    async (c) => {
    const { username, password } = await c.req.valid("json");
    const user = await db
        .select()
        .from(users)
        .where(eq(users.username, username))
        .get();

    if (!user) {
        throw new HTTPException(401, {
            message: "Incorrect username or password"
        });
    }

    const validPassword = await verify(user.password_hash, password, hashOptions);
    if (!validPassword) {
        throw new HTTPException(401, {
            message: "Incorrect username or password",
        })
    }

    const session = await lucia.createSession(user.id, {});
    const sessionCookie = lucia.createSessionCookie(session.id);
    c.header("Set-Cookie", sessionCookie.serialize(), {
        append: true,
    });

    return c.json({
      success: true,
      message: "You have been signed in!",
      data: {
        user: {
            id: user.id,
            name: user.name,
            username: user.username,
        }
    }
    }, 200);
});

authRoutes.post("/sign-up", 
    zValidator("json", signUpSchema),
    async (c) => {
    const { name, username, password } = await c.req.valid("json");
    const passwordHash = await hash(password, hashOptions);

    const newUser = await db
        .insert(users)
        .values({
            username,
            name, 
            password_hash: passwordHash,
        })
        .returning()
        .get();
    
        const session = await lucia.createSession(newUser.id, {});
        const sessionCookie = lucia.createSessionCookie(session.id);
        c.header("Set-Cookie", sessionCookie.serialize(), {
            append: true,
        })
    return c.json(
      {
        success: true,
        message: "You have been signed up!",
        data: {
            user: {
                id: newUser.id,
                name: newUser.name,
                username: newUser.username,
        }}
      },
      201,
    );
});

authRoutes.post("/sign-out", async (c) => {
  const session = c.get("session");
  if (!session) {
    throw new HTTPException(401, { message: "No session found" });
  }

  await lucia.invalidateSession(session.id);
  const sessionCookie = lucia.createBlankSessionCookie();
  c.header("Set-Cookie", sessionCookie.serialize()); // Remove the session cookie from the client

  return c.json({ success: true, message: "You have been signed out!" });
});

authRoutes.post("/validate-session", authGuard, async (c) => {
  const userId = c.get("user")!.id;
  
  // Fetch full user data from database
  const user = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .get();
  
  if (!user) {
    throw new HTTPException(401, { message: "User not found" });
  }
  
  return c.json({
    success: true,
    message: "Session is valid",
    data: {
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
      }
    }
  }, 200);
});


export default authRoutes; 