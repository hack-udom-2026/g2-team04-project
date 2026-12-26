import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

// routes here, all under /api/

let tableReady;

function ensureTable() {
  if (!tableReady) {
    tableReady = env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        done INTEGER NOT NULL DEFAULT 0
      )`
    )
      .run()
      .catch((error) => {
        tableReady = undefined;
        throw error;
      });
  }
  return tableReady;
}

function toItem(row) {
  return { id: row.id, title: row.title, done: Boolean(row.done) };
}

app.get("/api/items", async (req, res) => {
  await ensureTable();
  const { results } = await env.DB.prepare("SELECT * FROM items ORDER BY id").all();
  res.json(results.map(toItem));
});

app.post("/api/items", async (req, res) => {
  await ensureTable();
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
  if (!title) {
    return res.status(400).json({ error: "กรุณาใส่ชื่อรายการ" });
  }
  const row = await env.DB.prepare(
    "INSERT INTO items (title, done) VALUES (?, 0) RETURNING *"
  )
    .bind(title)
    .first();
  res.status(201).json(toItem(row));
});

app.put("/api/items/:id", async (req, res) => {
  await ensureTable();
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(404).json({ error: "ไม่พบรายการ" });
  }
  const existing = await env.DB.prepare("SELECT * FROM items WHERE id = ?")
    .bind(id)
    .first();
  if (!existing) {
    return res.status(404).json({ error: "ไม่พบรายการ" });
  }
  let title = existing.title;
  if (req.body?.title !== undefined) {
    title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    if (!title) {
      return res.status(400).json({ error: "กรุณาใส่ชื่อรายการ" });
    }
  }
  const done = req.body?.done !== undefined ? (req.body.done ? 1 : 0) : existing.done;
  const row = await env.DB.prepare(
    "UPDATE items SET title = ?, done = ? WHERE id = ? RETURNING *"
  )
    .bind(title, done, id)
    .first();
  res.json(toItem(row));
});

app.delete("/api/items/:id", async (req, res) => {
  await ensureTable();
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(404).json({ error: "ไม่พบรายการ" });
  }
  const row = await env.DB.prepare("DELETE FROM items WHERE id = ? RETURNING *")
    .bind(id)
    .first();
  if (!row) {
    return res.status(404).json({ error: "ไม่พบรายการ" });
  }
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
