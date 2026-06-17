import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { db } from "./db/connection.js";

const app = new Hono();
const [rows] = await db.query("SELECT 1");
console.log(rows);

app.get("/posts", async (c) => {
  const [rows] = await db.query(
    "SELECT * FROM posts"
  );
  return c.json(rows);
});

app.post("/posts", async (c) => {
  const body = await c.req.json();
  const { title, content } = body;
  await db.query(
    `
    INSERT INTO posts (
      title,
      content
    )
    VALUES (?, ?)
    `,
    [title, content]
  );
  return c.json({
    message: "投稿作成成功"
  });
});

serve({
  fetch: app.fetch,
  port: 3000
});
console.log("Server running on http://localhost:3000");
