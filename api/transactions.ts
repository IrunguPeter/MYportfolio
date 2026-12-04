/**
 * Vercel serverless function: /api/transactions
 * GET      — list all transactions
 * POST     — add a transaction
 * DELETE   — delete a transaction (query: ?id=...)
 */

import { getDb, saveDb, allRows, uuid, nowIso } from "./db.js";

export default async function handler(req: any, res: any) {
  const db = await getDb();

  if (req.method === "GET") {
    try {
      const rows = allRows<{
        id: string; created_at: string; kind: string; category: string;
        description: string; amount: number; currency: string; tx_date: string;
      }>(db.prepare("SELECT * FROM transactions ORDER BY tx_date DESC, created_at DESC"));
      return res.status(200).json(rows);
    } catch {
      return res.status(500).json({ error: "Failed to fetch transactions" });
    }
  }

  if (req.method === "POST") {
    try {
      const { kind, category, description, amount, currency, tx_date } = req.body || {};
      if (!kind || !description || !amount) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      db.prepare(
        `INSERT INTO transactions (id, created_at, kind, category, description, amount, currency, tx_date)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      ).run([
        uuid(), nowIso(), kind, category || "General", description,
        Number(amount), currency || "KES",
        tx_date || new Date().toISOString().slice(0, 10),
      ]);
      saveDb();
      return res.status(201).json({ success: true });
    } catch {
      return res.status(500).json({ error: "Failed to add transaction" });
    }
  }

  if (req.method === "DELETE") {
    try {
      const id = req.query?.id;
      if (!id) {
        return res.status(400).json({ error: "Missing id" });
      }
      db.prepare("DELETE FROM transactions WHERE id = ?").run([id]);
      saveDb();
      return res.status(200).json({ success: true });
    } catch {
      return res.status(500).json({ error: "Failed to delete transaction" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
