import { Hono } from "hono";
import { cors } from "hono/cors";
import decksRoute from "./routes/deck";
import { HTTPException } from "hono/http-exception";
import cardsRoute from "./routes/card";
import { error } from "./validators/response";
import {ZodError} from "zod";
import authRoutes from "./routes/auth";
import type { Context } from "./lib/context";
import { auth } from "./middleware/auth";

const app = new Hono<Context>();

app.use(
  "/*",
  cors({
    origin: (origin) => origin,
    credentials: true,
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    exposeHeaders: ["Set-Cookie"],
  }),
);
app.use("/*", auth);
app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.route("/", decksRoute);
app.route("/", cardsRoute);
app.route("/", authRoutes);

app.onError((err, c) => {
  console.error("Caught error:", err);



  if (err instanceof HTTPException) {
    let message = err.message;
    if (!message) {
      message = "An error occured";
    }
    
    return c.json(error(message), err.status);
  }

  if (err instanceof ZodError) {
    console.log("test");
    const first = err.issues[0];
    let field = "";
    if (first.path && first.path.length > 0) {
      field = String(first.path[0]);
    }

    let message = first.message;
    if (field !== "") {
      message = field + ": " + first.message; 
    }
  
    return c.json(
      error(message, {
        issues: err.issues,
        name: err.name,
      }),
      400
    );
  }

  return c.json(error("An unexpected error occured"), 500,);
});



export default app;

